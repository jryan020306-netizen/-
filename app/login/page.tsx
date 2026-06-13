import Link from "next/link";

export default function LoginPage() {
  return (
    <main style={pageStyle}>
      <section style={cardStyle}>
        <p style={labelStyle}>FITME ACCOUNT</p>

        <h1 style={titleStyle}>Login</h1>

        <p style={descStyle}>
          FitMe에 로그인하고 나만의 스타일 추천을 이어가세요.
        </p>

        <input
          type="email"
          placeholder="이메일"
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="비밀번호"
          style={inputStyle}
        />

        <Link href="/bodytype" style={buttonStyle}>
          로그인하기
        </Link>

        <Link href="/signup" style={subLinkStyle}>
          아직 계정이 없나요? 회원가입
        </Link>
      </section>
    </main>
  );
}

const pageStyle = {
  minHeight: "100vh",
  background:
    "linear-gradient(90deg, rgba(0,0,0,0.95), rgba(0,0,0,0.65)), url('/trends/quiet-luxury/2.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  color: "white",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "40px",
};

const cardStyle = {
  width: "420px",
  backgroundColor: "rgba(255,255,255,0.1)",
  border: "1px solid rgba(255,255,255,0.22)",
  backdropFilter: "blur(18px)",
  padding: "42px",
};

const labelStyle = {
  letterSpacing: "4px",
  fontSize: "12px",
  color: "#ccc",
  marginBottom: "18px",
};

const titleStyle = {
  fontFamily: "Georgia, serif",
  fontSize: "58px",
  marginBottom: "18px",
};

const descStyle = {
  color: "#ddd",
  lineHeight: "1.7",
  marginBottom: "30px",
};

const inputStyle = {
  width: "100%",
  padding: "16px",
  marginBottom: "14px",
  border: "none",
  outline: "none",
  backgroundColor: "white",
  color: "black",
  fontSize: "16px",
};

const buttonStyle = {
  display: "block",
  textAlign: "center" as const,
  backgroundColor: "white",
  color: "black",
  padding: "16px",
  textDecoration: "none",
  fontWeight: 800,
  marginTop: "10px",
};

const subLinkStyle = {
  display: "block",
  textAlign: "center" as const,
  color: "white",
  marginTop: "22px",
  textDecoration: "none",
};