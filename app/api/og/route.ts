import { lookup } from "node:dns/promises";
import { isIP } from "node:net";
import type { NextRequest } from "next/server";

const MAX_BYTES = 512 * 1024;
const MAX_REDIRECTS = 3;
const TIMEOUT_MS = 8000;

function isPrivateIp(ip: string): boolean {
  if (isIP(ip) === 4) {
    const [a, b] = ip.split(".").map(Number);
    return (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 100 && b >= 64 && b <= 127) ||
      a >= 224
    );
  }
  const v = ip.toLowerCase();
  if (v.startsWith("::ffff:")) return isPrivateIp(v.slice(7));
  return (
    v === "::" ||
    v === "::1" ||
    v.startsWith("fc") ||
    v.startsWith("fd") ||
    v.startsWith("fe8") ||
    v.startsWith("fe9") ||
    v.startsWith("fea") ||
    v.startsWith("feb")
  );
}

// 사설망/로컬 주소로의 요청(SSRF)을 막는다.
async function assertPublicUrl(url: URL) {
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("http(s) 링크만 지원합니다.");
  }
  const host = url.hostname.replace(/^\[|\]$/g, "");
  const addresses = isIP(host)
    ? [{ address: host }]
    : await lookup(host, { all: true });
  if (addresses.length === 0 || addresses.some((a) => isPrivateIp(a.address))) {
    throw new Error("접근할 수 없는 주소입니다.");
  }
}

async function fetchHtml(start: URL): Promise<{ html: string; url: URL }> {
  let current = start;
  for (let i = 0; i <= MAX_REDIRECTS; i++) {
    await assertPublicUrl(current);
    const res = await fetch(current, {
      redirect: "manual",
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; OnebiteLinkBot/1.0)",
        Accept: "text/html,application/xhtml+xml",
      },
    });
    if (res.status >= 300 && res.status < 400) {
      const location = res.headers.get("location");
      if (!location) throw new Error("잘못된 리다이렉트입니다.");
      current = new URL(location, current);
      continue;
    }
    if (!res.ok)
      throw new Error(`페이지를 불러오지 못했습니다 (${res.status}).`);

    const reader = res.body?.getReader();
    const chunks: Uint8Array[] = [];
    let total = 0;
    while (reader && total < MAX_BYTES) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
      total += value.length;
    }
    await reader?.cancel().catch(() => {});
    const html = new TextDecoder().decode(Buffer.concat(chunks));
    return { html, url: current };
  }
  throw new Error("리다이렉트가 너무 많습니다.");
}

function decodeEntities(s: string): string {
  return s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) =>
      String.fromCodePoint(parseInt(n, 16)),
    )
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .trim();
}

function parseMeta(html: string): Record<string, string> {
  const meta: Record<string, string> = {};
  for (const tag of html.match(/<meta\b[^>]*>/gi) ?? []) {
    const attrs: Record<string, string> = {};
    for (const m of tag.matchAll(/([\w:-]+)\s*=\s*("([^"]*)"|'([^']*)')/g)) {
      attrs[m[1].toLowerCase()] = m[3] ?? m[4] ?? "";
    }
    const key = (attrs.property ?? attrs.name)?.toLowerCase();
    if (key && attrs.content && !(key in meta)) {
      meta[key] = decodeEntities(attrs.content);
    }
  }
  return meta;
}

export async function GET(request: NextRequest) {
  const raw = request.nextUrl.searchParams.get("url");
  if (!raw) {
    return Response.json(
      { error: "url 파라미터가 필요합니다." },
      { status: 400 },
    );
  }

  let target: URL;
  try {
    target = new URL(raw);
  } catch {
    return Response.json({ error: "올바른 URL이 아닙니다." }, { status: 400 });
  }

  try {
    const { html, url } = await fetchHtml(target);
    const meta = parseMeta(html);
    const titleTag = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1];

    let image: string | null = null;
    const rawImage =
      meta["og:image"] ?? meta["og:image:url"] ?? meta["twitter:image"];
    if (rawImage) {
      try {
        image = new URL(rawImage, url).toString();
      } catch {}
    }

    return Response.json({
      title:
        meta["og:title"] ??
        meta["twitter:title"] ??
        (titleTag ? decodeEntities(titleTag) : url.hostname),
      description:
        meta["og:description"] ??
        meta["description"] ??
        meta["twitter:description"] ??
        "",
      image,
      url:
        meta["og:url"] && /^https?:\/\//i.test(meta["og:url"])
          ? meta["og:url"]
          : url.toString(),
    });
  } catch (e) {
    const message =
      e instanceof Error ? e.message : "정보를 가져오지 못했습니다.";
    return Response.json({ error: message }, { status: 422 });
  }
}
