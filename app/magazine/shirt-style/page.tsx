import Link from "next/link";

export default function ShirtStyleMagazine() {
  const keywords = ["오버핏 셔츠", "스트라이프", "오픈카라", "화이트 셔츠"];

  return (
    <main style={{ backgroundColor: "#080808", color: "white", minHeight: "100vh", padding: "90px 76px" }}>
      <section style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <p style={{ letterSpacing: "4px", color: "#aaa", marginBottom: "20px" }}>
          FITME AI MAGAZINE · MEN'S PICK
        </p>

        <h1 style={{ fontFamily: "Georgia, serif", fontSize: "76px", lineHeight: "1", marginBottom: "30px" }}>
          남자를 위한 셔츠 스타일링
        </h1>

        <p style={{ fontSize: "22px", lineHeight: "1.8", color: "#ddd", marginBottom: "50px" }}>
          AI가 체형과 분위기에 따라 어울리는 셔츠 스타일을 분석했습니다.
        </p>

        <div style={{ backgroundColor: "#f2eee7", color: "black", padding: "38px", borderRadius: "30px", marginBottom: "30px" }}>
          <p style={{ color: "#777", letterSpacing: "3px", fontSize: "13px", marginBottom: "14px" }}>
            AI SUMMARY
          </p>
          <h2 style={{ fontSize: "34px", marginBottom: "16px" }}>
            셔츠는 가장 쉽게 분위기를 바꿀 수 있는 핵심 아이템입니다.
          </h2>
          <p style={{ fontSize: "18px", lineHeight: "1.8", color: "#555" }}>
            오버핏 셔츠는 캐주얼하고 편안한 인상을 주며, 오픈카라 셔츠는 시원하고 성숙한 분위기를 만듭니다.
            화이트 셔츠는 슬랙스와 매치하면 미니멀하고 깔끔한 인상을 줄 수 있습니다.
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
          <Card title="오버핏 셔츠" color="#E8E0D2" text="체형을 자연스럽게 감싸주며 마른형과 비만형 모두에게 활용도가 높습니다." />
          <Card title="스트라이프 셔츠" color="#BFC7D5" text="세로 라인이 시선을 길게 만들어 슬림하고 키가 커 보이는 효과를 줍니다." />
          <Card title="오픈카라 셔츠" color="#C2A27A" text="목선이 자연스럽게 드러나 여름철 시원하고 세련된 분위기를 연출합니다." />
          <Card title="화이트 셔츠" color="#F7F7F2" text="슬랙스, 데님, 치노팬츠와 모두 잘 어울리는 기본 아이템입니다." />
        </div>

        <div style={{ marginTop: "40px", backgroundColor: "#111", border: "1px solid #333", padding: "34px", borderRadius: "28px" }}>
          <h2 style={{ fontSize: "30px", marginBottom: "18px" }}>AI Styling TIP</h2>
          <p style={{ fontSize: "18px", lineHeight: "1.8", color: "#ddd" }}>
            셔츠를 고를 때는 어깨선과 총장이 중요합니다. 너무 긴 셔츠는 다리가 짧아 보일 수 있으므로,
            하의에 넣어 입거나 세미와이드 팬츠와 균형을 맞추는 것이 좋습니다.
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