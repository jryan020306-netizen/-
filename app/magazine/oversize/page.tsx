import Link from "next/link";

export default function OversizeMagazine() {
  const keywords = ["실루엣", "비율", "와이드 팬츠", "스트릿 무드"];

  return (
    <main style={{ backgroundColor: "#080808", color: "white", minHeight: "100vh", padding: "90px 76px" }}>
      <section style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <p style={{ letterSpacing: "4px", color: "#aaa", marginBottom: "20px" }}>
          FITME AI MAGAZINE · STYLING TIP
        </p>

        <h1 style={{ fontFamily: "Georgia, serif", fontSize: "76px", lineHeight: "1", marginBottom: "30px" }}>
          오버핏 제대로 활용하는 법
        </h1>

        <p style={{ fontSize: "22px", lineHeight: "1.8", color: "#ddd", marginBottom: "50px" }}>
          AI가 오버핏 코디에서 중요한 비율, 실루엣, 컬러 조합을 분석했습니다.
        </p>

        <div style={{ backgroundColor: "#f2eee7", color: "black", padding: "38px", borderRadius: "30px", marginBottom: "30px" }}>
          <p style={{ color: "#777", letterSpacing: "3px", fontSize: "13px", marginBottom: "14px" }}>
            AI SUMMARY
          </p>
          <h2 style={{ fontSize: "34px", marginBottom: "16px" }}>
            오버핏은 큰 옷이 아니라 비율을 설계하는 스타일입니다.
          </h2>
          <p style={{ fontSize: "18px", lineHeight: "1.8", color: "#555" }}>
            상의와 하의가 모두 과하게 크면 몸의 비율이 무너질 수 있습니다.
            상의가 크다면 하의는 정리감 있게, 하의가 넓다면 상의는 적당한 기장으로 맞추는 것이 중요합니다.
          </p>
        </div>

        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "40px" }}>
          {keywords.map((item) => (
            <span key={item} style={{ border: "1px solid rgba(255,255,255,0.35)", padding: "12px 18px", borderRadius: "999px" }}>
              #{item}
            </span>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "24px" }}>
          <Card title="상의는 여유롭게" color="#D8D0C3" text="오버핏 상의는 어깨선이 자연스럽게 떨어지는 제품을 선택하면 체형 보완에 좋습니다." />
          <Card title="하의는 정리감 있게" color="#333333" text="와이드 팬츠를 입더라도 밑단이 너무 끌리지 않도록 길이를 조절하는 것이 중요합니다." />
          <Card title="컬러는 단순하게" color="#0B1F3A" text="실루엣이 큰 코디는 컬러가 많으면 산만해 보이므로 2~3가지 색으로 제한하는 것이 좋습니다." />
          <Card title="신발은 볼륨감 있게" color="#EFE6D8" text="오버핏 코디에는 스니커즈, 더비슈즈, 로퍼처럼 무게감 있는 신발이 잘 어울립니다." />
        </div>

        <div style={{ marginTop: "40px", backgroundColor: "#111", border: "1px solid #333", padding: "34px", borderRadius: "28px" }}>
          <h2 style={{ fontSize: "30px", marginBottom: "18px" }}>AI Styling TIP</h2>
          <p style={{ fontSize: "18px", lineHeight: "1.8", color: "#ddd" }}>
            오버핏을 입을 때 가장 중요한 것은 상하의 균형입니다.
            상의가 길면 하의는 비교적 깔끔하게, 하의가 넓으면 상의는 너무 길지 않게 맞춰야 전체 비율이 좋아 보입니다.
          </p>
        </div>

        <Link href="/" style={buttonStyle}>홈으로 돌아가기</Link>
      </section>
    </main>
  );
}

function Card({ title, text, color }: { title: string; text: string; color: string }) {
  return (
    <div style={{ backgroundColor: "#f2eee7", color: "black", padding: "30px", borderRadius: "24px" }}>
      <div style={{ width: "70px", height: "70px", backgroundColor: color, borderRadius: "18px", marginBottom: "20px" }} />
      <h2 style={{ fontSize: "30px", marginBottom: "14px" }}>{title}</h2>
      <p style={{ fontSize: "18px", lineHeight: "1.8", color: "#555" }}>{text}</p>
    </div>
  );
}

const buttonStyle = {
  display: "inline-block",
  marginTop: "50px",
  backgroundColor: "white",
  color: "black",
  padding: "16px 34px",
  textDecoration: "none",
  fontWeight: 800,
};