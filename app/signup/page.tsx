import AuthCard from "@/components/AuthCard";
import AuthInput from "@/components/AuthInput";

export default function SignupPage() {
  return (
    <AuthCard linkHref="/login" linkText="로그인">
      <form className="flex flex-col gap-4">
        <AuthInput
          label="이메일"
          type="email"
          autoComplete="email"
          placeholder="email@example.com"
        />
        <AuthInput
          label="비밀번호"
          type="password"
          autoComplete="new-password"
          placeholder="비밀번호를 입력하세요"
        />
        <AuthInput
          label="비밀번호 확인"
          type="password"
          autoComplete="new-password"
          placeholder="비밀번호를 다시 입력하세요"
        />
        {/* 회원가입 기능 구현 전까지는 제출되지 않도록 type="button" */}
        <button
          type="button"
          className="btn-primary rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white"
        >
          회원가입
        </button>
      </form>
    </AuthCard>
  );
}
