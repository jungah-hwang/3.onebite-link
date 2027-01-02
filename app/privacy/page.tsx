import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "개인정보 처리방침",
  description: "한입링크의 개인정보 처리방침 안내 페이지입니다.",
};

const SERVICE_NAME = "한입링크";
const OPERATOR_NAME = "황정아";
const CONTACT_EMAIL = "jungah.hwang@gmail.com";
// 내용을 바꿀 때만 함께 수정한다. (접속할 때마다 바뀌면 시행일이 될 수 없다)
const EFFECTIVE_DATE = "2027-01-02";

const cell = "border border-[var(--border)] px-3 py-2 text-left align-top";
const link = "text-[var(--accent-text)] underline";

const TITLES = [
  "개인정보의 처리 목적",
  "처리하는 개인정보의 항목",
  "개인정보의 처리 및 보유 기간",
  "개인정보의 파기 절차 및 방법",
  "개인정보 처리업무의 위탁",
  "개인정보의 국외 이전",
  "정보주체의 권리·의무 및 행사방법",
  "개인정보의 안전성 확보 조치",
  "쿠키 운영 및 거부 방법",
  "개인정보 보호책임자",
  "권익침해 구제방법",
  "처리방침의 변경",
];

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-10 text-[var(--text)]">
      <header className="mb-8 border-b border-[var(--border)] pb-6">
        <h1 className="text-3xl font-bold leading-tight">개인정보 처리방침</h1>
        <p className="mt-2 text-sm text-[var(--text-sub)]">
          시행일: <time dateTime={EFFECTIVE_DATE}>{EFFECTIVE_DATE}</time>
        </p>
      </header>

      <p className="mb-8">
        {SERVICE_NAME}(이하 &quot;서비스&quot;)는 「개인정보 보호법」 제30조에
        따라 정보주체의 개인정보를 보호하고 관련 고충을 신속하게 처리하기 위하여
        다음과 같이 개인정보 처리방침을 수립·공개합니다.
      </p>

      <nav
        aria-label="목차"
        className="mb-10 rounded-lg border border-[var(--border)] bg-[var(--card)] p-4"
      >
        <h2 className="mb-2 font-semibold">목차</h2>
        <ol className="list-decimal space-y-1 pl-5 text-sm">
          {TITLES.map((title, i) => (
            <li key={title}>
              <a href={`#s${i + 1}`} className="hover:underline">
                {title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="s1" className="mb-8 scroll-mt-6">
        <h2 className="mb-4 text-xl font-semibold">1. 개인정보의 처리 목적</h2>
        <p className="mb-3">
          {SERVICE_NAME}는 다음의 목적을 위하여 개인정보를 처리합니다. 목적이 변경되는 경우에는 「개인정보 보호법」 제18조에 따라 별도의 동의를 받는 등 필요한 조치를 이행합니다.
        </p>
        <ol className="list-decimal space-y-1 pl-6">
          <li><strong>회원 가입 및 관리</strong>: 가입 의사 확인, 본인 식별·인증, 비밀번호 재설정, 부정이용 방지</li>
          <li><strong>서비스 제공</strong>: 링크와 폴더의 저장·조회·수정·삭제</li>
          <li><strong>고충 처리</strong>: 문의 확인, 사실조사를 위한 연락, 처리 결과 통보</li>
        </ol>
      </section>

      <section id="s2" className="mb-8 scroll-mt-6">
        <h2 className="mb-4 text-xl font-semibold">2. 처리하는 개인정보의 항목</h2>
        <h3 className="mb-2 mt-4 font-semibold">가. 이메일 회원가입 시</h3>
        <ul className="list-disc space-y-1 pl-6">
          <li>이메일 주소, 비밀번호(단방향 암호화하여 저장하며 원문은 보관하지 않습니다)</li>
        </ul>
        <h3 className="mb-2 mt-4 font-semibold">나. 카카오 로그인 이용 시 (카카오로부터 제공받음)</h3>
        <ul className="list-disc space-y-1 pl-6">
          <li>닉네임, 프로필 이미지, 이메일 주소, 카카오 회원 식별번호</li>
        </ul>
        <h3 className="mb-2 mt-4 font-semibold">다. 서비스 이용 중 이용자가 입력·저장하는 정보</h3>
        <ul className="list-disc space-y-1 pl-6">
          <li>링크 주소·제목·설명·썸네일 주소, 폴더 이름</li>
        </ul>
        <h3 className="mb-2 mt-4 font-semibold">라. 자동으로 수집되는 항목</h3>
        <ul className="list-disc space-y-1 pl-6">
          <li>IP 주소, 쿠키, 접속 로그, 브라우저 및 기기 정보</li>
        </ul>
        <p className="mt-3 text-sm text-[var(--text-sub)]">
          처리의 법적 근거는 「개인정보 보호법」 제15조제1항제4호(계약의 체결·이행)입니다.
        </p>
      </section>

      <section id="s3" className="mb-8 scroll-mt-6">
        <h2 className="mb-4 text-xl font-semibold">3. 개인정보의 처리 및 보유 기간</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse bg-[var(--card)] text-sm">
            <thead>
              <tr>
                <th className={cell}>처리 목적</th>
                <th className={cell}>보유 기간</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={cell}>회원 가입 및 관리</td>
                <td className={cell}>회원 탈퇴 시까지</td>
              </tr>
              <tr>
                <td className={cell}>서비스 제공(저장한 링크·폴더)</td>
                <td className={cell}>이용자가 삭제하거나 회원 탈퇴 시까지</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-[var(--text-sub)]">
          다만 관계 법령에 따른 보존 의무가 있거나 법령 위반에 대한 수사·조사가 진행 중인 경우에는 해당 기간이 끝날 때까지 보유합니다.
        </p>
      </section>

      <section id="s4" className="mb-8 scroll-mt-6">
        <h2 className="mb-4 text-xl font-semibold">4. 개인정보의 파기 절차 및 방법</h2>
        <p className="mb-3">
          보유 기간이 지나거나 처리 목적을 달성하여 개인정보가 불필요하게 되면 지체 없이 파기합니다.
        </p>
        <ul className="list-disc space-y-1 pl-6">
          <li><strong>파기 절차</strong>: 회원 탈퇴는 아래 이메일로 요청할 수 있으며, 요청을 확인한 뒤 계정과 저장한 링크·폴더를 지체 없이 삭제합니다.</li>
          <li><strong>파기 방법</strong>: 전자적 파일은 복구할 수 없는 방법으로 영구 삭제합니다.</li>
        </ul>
      </section>

      <section id="s5" className="mb-8 scroll-mt-6">
        <h2 className="mb-4 text-xl font-semibold">5. 개인정보 처리업무의 위탁</h2>
        <p className="mb-3">
          {SERVICE_NAME}는 서비스 운영을 위해 다음과 같이 개인정보 처리업무를 위탁합니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse bg-[var(--card)] text-sm">
            <thead>
              <tr>
                <th className={cell}>수탁업체</th>
                <th className={cell}>위탁 업무</th>
                <th className={cell}>처리 지역</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={cell}>Supabase, Inc.</td>
                <td className={cell}>회원 인증, 인증 메일 발송, 데이터베이스 운영</td>
                <td className={cell}>영국 (런던)</td>
              </tr>
              <tr>
                <td className={cell}>Vercel Inc.</td>
                <td className={cell}>웹 서비스 호스팅 및 배포</td>
                <td className={cell}>대한민국 (서울)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="s6" className="mb-8 scroll-mt-6">
        <h2 className="mb-4 text-xl font-semibold">6. 개인정보의 국외 이전</h2>
        <p className="mb-3">
          회원 정보와 저장한 데이터는 국외의 데이터베이스에 보관됩니다. 「개인정보 보호법」 제28조의8제1항제3호에 따라 계약 이행에 필요한 처리위탁·보관 사항을 다음과 같이 공개합니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse bg-[var(--card)] text-sm">
            <thead>
              <tr>
                <th className={cell}>구분</th>
                <th className={cell}>내용</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={cell}>이전받는 자</td>
                <td className={cell}>Supabase, Inc. (privacy@supabase.com)</td>
              </tr>
              <tr>
                <td className={cell}>이전 국가</td>
                <td className={cell}>영국 (런던, AWS eu-west-2 리전)</td>
              </tr>
              <tr>
                <td className={cell}>이전 항목</td>
                <td className={cell}>2항의 개인정보</td>
              </tr>
              <tr>
                <td className={cell}>이전 시기 및 방법</td>
                <td className={cell}>회원가입·로그인·서비스 이용 시점에 암호화된 통신망(HTTPS)으로 전송</td>
              </tr>
              <tr>
                <td className={cell}>이전 목적</td>
                <td className={cell}>회원 인증, 인증 메일 발송, 데이터 저장</td>
              </tr>
              <tr>
                <td className={cell}>보유·이용 기간</td>
                <td className={cell}>회원 탈퇴 또는 위탁계약 종료 시까지</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3">
          국외 이전을 원하지 않으면 회원가입을 하지 않거나 회원 탈퇴를 요청하여 거부할 수 있습니다. 다만 이 경우 서비스를 이용할 수 없습니다.
        </p>
      </section>

      <section id="s7" className="mb-8 scroll-mt-6">
        <h2 className="mb-4 text-xl font-semibold">7. 정보주체의 권리·의무 및 행사방법</h2>
        <p className="mb-3">
          정보주체는 언제든지 다음의 권리를 행사할 수 있습니다.
        </p>
        <ol className="list-decimal space-y-1 pl-6">
          <li>개인정보 열람 요구</li>
          <li>개인정보 정정·삭제 요구</li>
          <li>개인정보 처리정지 요구</li>
          <li>개인정보 처리에 대한 동의 철회 및 회원 탈퇴</li>
        </ol>
        <p className="mt-3">
          권리 행사는 <a href={`mailto:${CONTACT_EMAIL}`} className={link}>{CONTACT_EMAIL}</a>
          이메일로 요청할 수 있으며, 지체 없이 조치하겠습니다.
        </p>
      </section>

      <section id="s8" className="mb-8 scroll-mt-6">
        <h2 className="mb-4 text-xl font-semibold">8. 개인정보의 안전성 확보 조치</h2>
        <ul className="list-disc space-y-1 pl-6">
          <li><strong>기술적 조치</strong>: 접근 권한 관리, 비밀번호 단방향 암호화 저장, HTTPS 통신 암호화, 데이터베이스 행 수준 보안(RLS) 적용</li>
          <li><strong>관리적 조치</strong>: 개인정보 취급자 최소화</li>
          <li><strong>물리적 조치</strong>: 보안 인증(SOC 2)을 획득한 클라우드 사업자의 인프라 이용</li>
        </ul>
      </section>

      <section id="s9" className="mb-8 scroll-mt-6">
        <h2 className="mb-4 text-xl font-semibold">9. 쿠키 운영 및 거부 방법</h2>
        <p className="mb-3">
          {SERVICE_NAME}는 로그인 상태를 유지하기 위해 쿠키를 사용합니다.
        </p>
        <ul className="list-disc space-y-1 pl-6">
          <li><strong>사용 목적</strong>: 로그인 세션 유지 및 인증</li>
          <li><strong>거부 방법</strong>: 웹브라우저 설정의 개인정보 보호 메뉴에서 쿠키 저장을 거부할 수 있습니다. 다만 거부하면 로그인이 필요한 서비스를 이용할 수 없습니다.</li>
        </ul>
      </section>

      <section id="s10" className="mb-8 scroll-mt-6">
        <h2 className="mb-4 text-xl font-semibold">10. 개인정보 보호책임자</h2>
        <ul className="list-disc space-y-1 pl-6">
          <li><strong>개인정보 보호책임자</strong>: {OPERATOR_NAME} (개인 운영자)</li>
          <li><strong>연락처</strong>: <a href={`mailto:${CONTACT_EMAIL}`} className={link}>{CONTACT_EMAIL}</a></li>
        </ul>
      </section>

      <section id="s11" className="mb-8 scroll-mt-6">
        <h2 className="mb-4 text-xl font-semibold">11. 권익침해 구제방법</h2>
        <p className="mb-3">
          개인정보 침해에 대한 분쟁 해결이나 상담은 아래 기관에 신청할 수 있습니다.
        </p>
        <ul className="list-disc space-y-1 pl-6">
          <li>개인정보분쟁조정위원회: 1833-6972 (<a href="https://www.kopico.go.kr" target="_blank" rel="noreferrer noopener" className={link}>www.kopico.go.kr</a>)</li>
          <li>개인정보침해신고센터: 118 (<a href="https://privacy.kisa.or.kr" target="_blank" rel="noreferrer noopener" className={link}>privacy.kisa.or.kr</a>)</li>
          <li>대검찰청: 1301 (<a href="https://www.spo.go.kr" target="_blank" rel="noreferrer noopener" className={link}>www.spo.go.kr</a>)</li>
          <li>경찰청: 182 (<a href="https://ecrm.police.go.kr" target="_blank" rel="noreferrer noopener" className={link}>ecrm.police.go.kr</a>)</li>
        </ul>
      </section>

      <section id="s12" className="mb-8 scroll-mt-6">
        <h2 className="mb-4 text-xl font-semibold">12. 처리방침의 변경</h2>
        <p className="mb-3">
          이 개인정보 처리방침은 {EFFECTIVE_DATE}부터 적용됩니다. 내용이 추가·삭제·수정되는 경우에는 시행 7일 전부터 서비스 안에서 알립니다.
        </p>
      </section>
    </main>
  );
}
