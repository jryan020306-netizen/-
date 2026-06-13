import Link from "next/link";

export default function PresentationPage() {
  const steps = [
    ["01", "Home", "서비스 첫 화면 소개", "/"],
    ["02", "Style AI", "체형 선택 및 스타일 추천", "/bodytype"],
    ["03", "Outfit AI", "전신 사진 기반 코디 평가", "/upload"],
    ["04", "Color AI", "퍼스널 컬러 진단", "/personal-color"],
    ["05", "Virtual Fitting", "AI 실사형 피팅 시연", "/virtual-fitting"],
    ["06", "My Closet", "저장한 코디 확인", "/my-closet"],
    ["07", "Compare", "Before / After 비교", "/compare"],
  ];

  return (
    <main style={pageStyle}>
      <section style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <p style={labelStyle}>FITME PRESENTATION MODE</p>

        <h1 style={titleStyle}>
          Demo
          <br />
          Flow
        </h1>

        <p style={descStyle}>
          발표 시 아래 순서대로 클릭하면 FitMe의 핵심 기능을 빠르게 시연할 수 있습니다.
        </p>

        <div style={gridStyle}>
          {steps.map((step) => (
            <Link key={step[0]} href={step[3]} style={cardStyle}>
              <p style={numberStyle}>{step[0]}</p>
              <h2 style={{ fontSize: "30px", marginBottom: "12px" }}>
                {step[1]}
              </h2>
              <p style={{ color: "#555", lineHeight: "1.7" }}>
                {step[2]}
              </p>
              <p style={{ marginTop: "28px", fontWeight: 900 }}>
                이동하기 →
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

const pageStyle = {
  minHeight: "100vh",
  background:
    "linear-gradient(rgba(0,0,0,0.86), rgba(0,0,0,0.86)), url('/trends/minimal-black/1.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  color: "white",
  padding: "90px 76px",
};

const labelStyle = {
  letterSpacing: "4px",
  color: "#ccc",
  fontSize: "14px",
  marginBottom: "20px",
};

const titleStyle = {
  fontFamily: "Georgia",
  fontSize: "76px",
  lineHeight: "0.95",
  marginBottom: "28px",
};

const descStyle = {
  color: "#ddd",
  fontSize: "21px",
  lineHeight: "1.8",
  marginBottom: "42px",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "24px",
};

const cardStyle = {
  backgroundColor: "#f2eee7",
  color: "black",
  textDecoration: "none",
  padding: "32px",
  minHeight: "250px",
  display: "flex",
  flexDirection: "column" as const,
  justifyContent: "space-between",
};

const numberStyle = {
  fontFamily: "Georgia",
  fontSize: "46px",
  color: "#999",
};