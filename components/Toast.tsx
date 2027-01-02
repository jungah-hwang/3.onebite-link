"use client";

import { useEffect } from "react";

export default function Toast({
  message,
  onClose,
}: {
  message: string;
  onClose: () => void;
}) {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  return (
    <div
      role="alert"
      className="fixed left-1/2 top-4 z-30 w-max max-w-[calc(100%-2rem)] -translate-x-1/2 rounded-md border border-[var(--error)] bg-[var(--card)] px-4 py-2 text-sm text-[var(--text)]"
    >
      {message}
    </div>
  );
}
