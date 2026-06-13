import Link from "next/link";

export default function BodySummerMagazine() {
  const keywords = ["린넨", "세미와이드", "레이어드", "밝은 뉴트럴톤"];

  return (
    <main style={{ backgroundColor: "#080808", color: "white", minHeight: "100vh", padding: "90px 76px" }}>
      <section style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <p style={{ letterSpacing: "4px", color: "#aaa", marginBottom: "20px" }}>
          FITME AI MAGAZINE · STYLE GUIDE
        </p>

        <h1 style={{ fontFamily: "Georgia, serif", fontSize: "76px", lineHeight: "1", marginBottom: "30px" }}>
          체형별 여름 코디 가이드
        </h1>

        <p style={{ fontSize: "22px", lineHeight: "1.8", color: "#ddd", marginBottom: "50px" }}>
          AI가 체형별 특징, 여름 소재, 색상 조합을 기준으로 분석한 스타일 가이드입니다.
        </p>

        <div style={{ backgroundColor: "#f2eee7", color: "black", padding: "38px", borderRadius: "30px", marginBottom: "30px" }}>
          <p style={{ color: "#777", letterSpacing: "3px", fontSize: "13px", marginBottom: "14px" }}>
            AI SUMMARY
          </p>

          <h2 style={{ fontSize: "34px", marginBottom: "16px" }}>
            여름 코디의 핵심은 가벼운 소재와 체형 보완 실루엣입니다.
          </h2>

          <p style={{ fontSize: "18px", lineHeight: "1.8", color: "#555" }}>
            린넨 셔츠, 반팔 니트, 세미와이드 팬츠처럼 통기성이 좋은 소재와 여유 있는 실루엣을 활용하면
            체형의 단점을 자연스럽게 보완하면서도 계절감 있는 스타일을 완성할 수 있습니다.
          </p>
        </div>

        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "40px" }}>
          {keywords.map((item) => (
            <span
              key={item}
              style={{
                border: "1px solid rgba(255,255,255,0.35)",
                padding: "12px 18px",
                borderRadius: "999px",
                color: "#eee",
              }}
            >
              #{item}
            </span>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "24px" }}>
          <Card title="마른형" color="#F2EEE7" text="너무 딱 붙는 옷보다 레이어드가 가능한 린넨 셔츠, 반팔 셔츠, 와이드 팬츠를 추천합니다. 밝은 컬러를 활용하면 볼륨감이 살아납니다." />
          <Card title="보통형" color="#E0D0B8" text="기본 티셔츠, 세미와이드 데님, 반팔 셔츠 등 대부분의 스타일이 잘 어울립니다. 상하의 색상 대비를 활용하면 더 세련된 인상을 줄 수 있습니다." />
          <Card title="근육형" color="#B9A48A" text="상체가 과하게 부각되지 않도록 오픈카라 셔츠나 여유 있는 반팔 니트를 추천합니다. 하의는 스트레이트 핏이 균형을 잡아줍니다." />
          <Card title="비만형" color="#3A3A3A" text="어두운 톤 상의와 일자로 떨어지는 팬츠를 활용하면 시각적으로 슬림한 인상을 만들 수 있습니다. 소재는 너무 얇지 않은 제품이 좋습니다." />
        </div>

        <div style={{ marginTop: "40px", backgroundColor: "#111", border: "1px solid #333", padding: "34px", borderRadius: "28px" }}>
          <h2 style={{ fontSize: "30px", marginBottom: "18px" }}>AI Styling TIP</h2>
          <p style={{ fontSize: "18px", lineHeight: "1.8", color: "#ddd" }}>
            여름에는 얇은 소재 때문에 체형이 더 드러날 수 있으므로, 너무 타이트한 핏보다 자연스럽게 떨어지는 실루엣을 선택하는 것이 중요합니다.
            색상은 화이트, 아이보리, 베이지, 네이비처럼 안정적인 조합을 추천합니다.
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