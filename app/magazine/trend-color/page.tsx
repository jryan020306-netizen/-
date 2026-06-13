import Link from "next/link";

export default function TrendColorMagazine() {
  const keywords = ["모카 브라운", "딥 네이비", "아이보리", "올리브 카키"];

  return (
    <main style={{ backgroundColor: "#080808", color: "white", minHeight: "100vh", padding: "90px 76px" }}>
      <section style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <p style={{ letterSpacing: "4px", color: "#aaa", marginBottom: "20px" }}>
          FITME AI MAGAZINE · TREND COLOR
        </p>

        <h1 style={{ fontFamily: "Georgia, serif", fontSize: "76px", lineHeight: "1", marginBottom: "30px" }}>
          2026 트렌드 컬러 Best 5
        </h1>

        <p style={{ fontSize: "22px", lineHeight: "1.8", color: "#ddd", marginBottom: "50px" }}>
          AI가 패션 트렌드와 코디 활용도를 기준으로 올해 주목할 컬러를 분석했습니다.
        </p>

        <div style={{ backgroundColor: "#f2eee7", color: "black", padding: "38px", borderRadius: "30px", marginBottom: "30px" }}>
          <p style={{ color: "#777", letterSpacing: "3px", fontSize: "13px", marginBottom: "14px" }}>
            AI SUMMARY
          </p>
          <h2 style={{ fontSize: "34px", marginBottom: "16px" }}>
            2026년은 차분한 뉴트럴 컬러와 깊이 있는 다크톤이 중심입니다.
          </h2>
          <p style={{ fontSize: "18px", lineHeight: "1.8", color: "#555" }}>
            모카 브라운, 딥 네이비, 차콜 그레이처럼 안정적인 컬러는 다양한 체형과 스타일에 활용하기 좋습니다.
            밝은 아이보리와 카키는 포인트 컬러로 활용하기 좋습니다.
          </p>
        </div>

        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "40px" }}>
          {keywords.map((item) => (
            <span key={item} style={{ border: "1px solid rgba(255,255,255,0.35)", padding: "12px 18px", borderRadius: "999px" }}>
              #{item}
            </span>
          ))}
        </div>

        <div style={{ display: "grid", gap: "24px" }}>
          <ColorCard title="Mocha Brown" text="따뜻하고 고급스러운 브라운 계열로 조용한 럭셔리 스타일에 잘 어울립니다." color="#6F4E37" />
          <ColorCard title="Deep Navy" text="블랙보다 부드럽고 세련된 인상을 주며 셔츠, 슬랙스, 아우터에 활용하기 좋습니다." color="#0B1F3A" />
          <ColorCard title="Ivory Cream" text="밝고 부드러운 이미지를 만들어주며 어두운 상의와 매치하면 균형감이 좋습니다." color="#EFE6D8" />
          <ColorCard title="Charcoal Gray" text="미니멀룩과 테크웨어 모두에 어울리는 실용적인 컬러입니다." color="#3A3A3A" />
          <ColorCard title="Olive Khaki" text="캐주얼과 고프코어 스타일에 강하며 블랙, 화이트, 베이지와 잘 어울립니다." color="#556B2F" />
        </div>

        <div style={{ marginTop: "40px", backgroundColor: "#111", border: "1px solid #333", padding: "34px", borderRadius: "28px" }}>
          <h2 style={{ fontSize: "30px", marginBottom: "18px" }}>AI Styling TIP</h2>
          <p style={{ fontSize: "18px", lineHeight: "1.8", color: "#ddd" }}>
            트렌드 컬러는 전체 코디의 70% 이상을 차지하기보다 상의, 하의, 신발, 가방 중 한 영역에 포인트로 사용하는 것이 좋습니다.
            뉴트럴 컬러를 기본으로 두고 딥 네이비나 카키를 더하면 안정적인 코디가 완성됩니다.
          </p>
        </div>

        <Link href="/" style={buttonStyle}>홈으로 돌아가기</Link>
      </section>
    </main>
  );
}

function ColorCard({ title, text, color }: { title: string; text: string; color: string }) {
  return (
    <div style={{ backgroundColor: "#f2eee7", color: "black", padding: "30px", borderRadius: "24px", display: "grid", gridTemplateColumns: "130px 1fr", gap: "24px", alignItems: "center" }}>
      <div style={{ height: "130px", backgroundColor: color, borderRadius: "20px" }} />
      <div>
        <h2 style={{ fontSize: "30px", marginBottom: "12px" }}>{title}</h2>
        <p style={{ fontSize: "18px", lineHeight: "1.8", color: "#555" }}>{text}</p>
      </div>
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