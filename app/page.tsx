"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [heroSlide, setHeroSlide] = useState(0);
  const [trendSlide, setTrendSlide] = useState(0);

  useEffect(() => {
    const heroTimer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % 3);
    }, 5000);

    const trendTimer = setInterval(() => {
      setTrendSlide((prev) => (prev + 1) % 5);
    }, 5000);

    return () => {
      clearInterval(heroTimer);
      clearInterval(trendTimer);
    };
  }, []);

  const heroImages = [
    { title: "MINIMAL BLACK", image: "/trends/minimal-black/1.jpg" },
    { title: "QUIET LUXURY", image: "/trends/quiet-luxury/1.jpg" },
    { title: "TECH WEAR", image: "/trends/tech-wear/1.jpg" },
  ];

  const trends = [
    {
      title: "MINIMAL BLACK",
      subtitle: "올블랙 · 시크 · 미니멀",
      images: [
        "/trends/minimal-black/1.jpg",
        "/trends/minimal-black/2.jpg",
        "/trends/minimal-black/3.jpg",
        "/trends/minimal-black/4.jpg",
        "/trends/minimal-black/5.jpg",
      ],
    },
    {
      title: "QUIET LUXURY",
      subtitle: "뉴트럴톤 · 고급 소재 · 절제된 실루엣",
      images: [
        "/trends/quiet-luxury/1.jpg",
        "/trends/quiet-luxury/2.jpg",
        "/trends/quiet-luxury/3.jpg",
        "/trends/quiet-luxury/4.jpg",
        "/trends/quiet-luxury/5.jpg",
      ],
    },
    {
      title: "TECH WEAR",
      subtitle: "기능성 · 블랙 나일론 · 고프코어",
      images: [
        "/trends/tech-wear/1.jpg",
        "/trends/tech-wear/2.jpg",
        "/trends/tech-wear/3.jpg",
        "/trends/tech-wear/4.jpg",
        "/trends/tech-wear/5.jpg",
      ],
    },
  ];

  const news = [
    ["VOGUE", "Paris Fashion Week 컬렉션 보기", "Fashion Show", "https://www.vogue.com/fashion-shows"],
    ["GQ", "남성 패션 트렌드 확인하기", "Men's Fashion", "https://www.gq.com/fashion"],
    ["WWD", "글로벌 패션 비즈니스 뉴스", "Fashion News", "https://wwd.com/fashion-news/"],
    ["PANTONE", "올해의 컬러 확인하기", "Trend Color", "https://www.pantone.com/color-of-the-year"],
  ];

  const services = [
    ["BODY AI", "체형 분석", "나의 체형에 맞는 스타일 제안", "/bodytype"],
    ["OUTFIT AI", "코디 평가", "전신 사진으로 코디 점수 분석", "/upload"],
    ["COLOR AI", "퍼스널 컬러", "나에게 어울리는 컬러 진단", "/personal-color"],
    ["FITTING AI", "가상 피팅", "얼굴 사진과 신체정보로 마네킹 피팅", "/virtual-fitting"],
  ];

  const magazines = [
    ["체형별 여름 코디 가이드", "STYLE GUIDE", "/magazine/body-summer"],
    ["남자를 위한 셔츠 스타일링", "MEN'S PICK", "/magazine/shirt-style"],
    ["오버핏 제대로 활용하는 법", "STYLING TIP", "/magazine/oversize"],
    ["2026 트렌드 컬러 Best 5", "TREND COLOR", "/magazine/trend-color"],
  ];

  return (
    <main style={{ backgroundColor: "#080808", color: "white" }}>
      <section
        style={{
          minHeight: "calc(100vh - 72px)",
          position: "relative",
          overflow: "hidden",
          backgroundImage: `
            linear-gradient(90deg, rgba(0,0,0,0.96), rgba(0,0,0,0.48), rgba(0,0,0,0.9)),
            url('${heroImages[heroSlide].image}')
          `,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          padding: "0 76px",
        }}
      >
        <div style={{ maxWidth: "840px", zIndex: 2 }}>
          <p style={heroLabel}>FITME 2026 · AI FASHION PLATFORM</p>

          <h1 style={heroTitle}>
            CREATE
            <br />
            YOUR OWN
            <br />
            STYLE
          </h1>

          <p style={heroDesc}>
            체형 분석, 코디 평가, 퍼스널 컬러, 가상 피팅까지
            <br />
            AI 기반으로 나에게 맞는 스타일을 제안합니다.
          </p>

          <div style={{ display: "flex", gap: "18px", flexWrap: "wrap" }}>
            <Link href="/bodytype" style={buttonWhite}>
              START STYLING →
            </Link>

            <Link href="/virtual-fitting" style={buttonLine}>
              VIRTUAL FITTING →
            </Link>

            <Link href="/upload" style={buttonLine}>
              AI OUTFIT →
            </Link>
          </div>
        </div>

        <div style={heroSideNav}>
          {heroImages.map((item, index) => (
            <div
              key={item.title}
              style={{
                marginBottom: "24px",
                color: index === heroSlide ? "white" : "rgba(255,255,255,0.35)",
              }}
            >
              <p style={{ fontSize: "38px", fontFamily: "Georgia, serif" }}>
                0{index + 1}
              </p>
              <p style={{ fontSize: "12px", letterSpacing: "2px" }}>
                {item.title}
              </p>
            </div>
          ))}
        </div>

        <div style={scrollText}>SCROLL ↓</div>
      </section>

      <section style={lightSection}>
        <div style={sectionHeader}>
          <div>
            <p style={smallLabel}>2026 STYLE ARCHIVE</p>
            <h2 style={sectionTitle}>TREND REPORT</h2>
          </div>
          <p style={{ fontSize: "18px", color: "#555" }}>
            5초마다 바뀌는 트렌드 룩북
          </p>
        </div>

        <div style={threeGrid}>
          {trends.map((item) => (
            <div
              key={item.title}
              style={{
                height: "440px",
                position: "relative",
                overflow: "hidden",
                backgroundImage: `linear-gradient(0deg, rgba(0,0,0,0.84), rgba(0,0,0,0.08)), url('${item.images[trendSlide]}')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                padding: "32px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "end",
              }}
            >
              <p style={trendTopLeft}>2026 TREND</p>
              <p style={trendTopRight}>{trendSlide + 1} / 5</p>

              <h3 style={trendTitle}>{item.title}</h3>
              <p style={trendSub}>{item.subtitle}</p>
              <p style={exploreText}>EXPLORE →</p>
            </div>
          ))}
        </div>
      </section>

      <section style={fittingPreviewSection}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "70px", alignItems: "center" }}>
          <div>
            <p style={{ ...smallLabel, color: "#aaa" }}>NEW FEATURE</p>

            <h2 style={{ ...sectionTitle, color: "white", fontSize: "64px", marginBottom: "28px" }}>
              VIRTUAL
              <br />
              FITTING
            </h2>

            <p style={{ fontSize: "21px", color: "#ddd", lineHeight: "1.8", marginBottom: "36px" }}>
              얼굴 사진과 신체정보를 입력하면 정면 3D 느낌의 2D 마네킹을 생성하고,
              상의와 하의 색상까지 직접 바꿔볼 수 있습니다.
            </p>

            <div style={{ display: "grid", gap: "14px", marginBottom: "36px" }}>
              <p style={checkText}>✓ 얼굴 사진을 마네킹에 적용</p>
              <p style={checkText}>✓ 키·몸무게·체형 기반 비율 조정</p>
              <p style={checkText}>✓ 상의·하의·색상 선택 가능</p>
              <p style={checkText}>✓ Gemini 분석 결과와 추후 연동 가능</p>
            </div>

            <Link href="/virtual-fitting" style={buttonWhite}>
              마네킹 피팅 시작하기 →
            </Link>
          </div>

          <div style={mannequinPreviewCard}>
            <p style={{ letterSpacing: "3px", color: "#aaa", fontSize: "13px", marginBottom: "18px" }}>
              LIVE MANNEQUIN PREVIEW
            </p>

            <div style={mannequinStage}>
              <svg width="300" height="460" viewBox="0 0 430 640">
                <defs>
                  <radialGradient id="skinPreview" cx="50%" cy="35%" r="70%">
                    <stop offset="0%" stopColor="#f0d5bd" />
                    <stop offset="100%" stopColor="#c79b7d" />
                  </radialGradient>

                  <linearGradient id="clothShadow" x1="0" x2="1">
                    <stop offset="0%" stopColor="rgba(255,255,255,0.25)" />
                    <stop offset="50%" stopColor="rgba(255,255,255,0.03)" />
                    <stop offset="100%" stopColor="rgba(0,0,0,0.35)" />
                  </linearGradient>

                  <filter id="previewShadow">
                    <feDropShadow dx="0" dy="14" stdDeviation="12" floodOpacity="0.35" />
                  </filter>
                </defs>

                <ellipse cx="215" cy="610" rx="120" ry="22" fill="rgba(0,0,0,0.38)" />

                <circle cx="215" cy="70" r="47" fill="url(#skinPreview)" filter="url(#previewShadow)" />
                <ellipse cx="199" cy="66" rx="4" ry="5" fill="#3a2a20" />
                <ellipse cx="231" cy="66" rx="4" ry="5" fill="#3a2a20" />
                <path d="M201 88 Q215 98 229 88" stroke="#7b4a3a" strokeWidth="3" fill="none" />

                <rect x="197" y="111" width="36" height="34" rx="15" fill="url(#skinPreview)" />

                <path
                  d="M158 150 Q215 126 272 150 L268 338 Q215 368 162 338 Z"
                  fill="#111111"
                  filter="url(#previewShadow)"
                />

                <path d="M215 150 L215 338" stroke="rgba(255,255,255,0.35)" strokeWidth="3" />
                <path d="M195 150 L215 176 L235 150" fill="rgba(255,255,255,0.28)" />

                <path
                  d="M162 338 L268 338 L286 574 Q237 590 223 574 L215 372 L207 574 Q193 590 144 574 Z"
                  fill="#e8dfcf"
                  filter="url(#previewShadow)"
                />

                <path d="M215 372 L215 574" stroke="rgba(0,0,0,0.2)" strokeWidth="3" />

                <path
                  d="M158 150 Q215 126 272 150 L268 338 Q215 368 162 338 Z"
                  fill="url(#clothShadow)"
                />

                <path
                  d="M162 338 L268 338 L286 574 Q237 590 223 574 L215 372 L207 574 Q193 590 144 574 Z"
                  fill="url(#clothShadow)"
                />
              </svg>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", marginTop: "22px" }}>
              <div style={miniStat}>
                <p style={miniStatLabel}>BODY</p>
                <p>Normal</p>
              </div>

              <div style={miniStat}>
                <p style={miniStatLabel}>TOP</p>
                <p>Black Shirt</p>
              </div>

              <div style={miniStat}>
                <p style={miniStatLabel}>BOTTOM</p>
                <p>Ivory Pants</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={darkSection}>
        <div style={sectionHeader}>
          <div>
            <p style={{ ...smallLabel, color: "#aaa" }}>GLOBAL FASHION SOURCE</p>
            <h2 style={{ ...sectionTitle, color: "white" }}>FASHION NEWS</h2>
          </div>
          <p style={{ color: "#aaa" }}>실제 사이트 연결</p>
        </div>

        <div style={fourGrid}>
          {news.map((item) => (
            <a
              key={item[0]}
              href={item[3]}
              target="_blank"
              rel="noopener noreferrer"
              style={newsCard}
            >
              <div>
                <p style={newsLabel}>{item[0]}</p>
                <h3 style={newsTitle}>{item[1]}</h3>
              </div>
              <p style={{ color: "#555" }}>{item[2]} →</p>
            </a>
          ))}
        </div>
      </section>

      <section style={lightSection}>
        <p style={smallLabel}>FITME AI SYSTEM</p>
        <h2 style={{ ...sectionTitle, marginBottom: "42px" }}>AI SERVICE</h2>

        <div style={fourGrid}>
          {services.map((item) => (
            <Link key={item[0]} href={item[3]} style={serviceCard}>
              <div>
                <p style={serviceLabel}>{item[0]}</p>
                <h3 style={serviceTitle}>{item[1]}</h3>
                <p style={serviceDesc}>{item[2]}</p>
              </div>
              <p style={{ fontSize: "30px" }}>→</p>
            </Link>
          ))}
        </div>
      </section>

      <section style={darkSection}>
        <p style={{ ...smallLabel, color: "#aaa" }}>AI EDITORIAL CONTENTS</p>
        <h2 style={{ ...sectionTitle, color: "white", marginBottom: "40px" }}>
          FITME MAGAZINE
        </h2>

        <div style={fourGrid}>
          {magazines.map((item) => (
            <Link key={item[0]} href={item[2]} style={magazineCard}>
              <p style={magazineLabel}>{item[1]}</p>
              <h3 style={magazineTitle}>{item[0]}</h3>
              <p>AI 분석 보기 →</p>
            </Link>
          ))}
        </div>
      </section>

      <section style={colorSection}>
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "60px", alignItems: "center" }}>
          <div>
            <p style={smallLabel}>2026 TREND COLOR</p>
            <h2 style={colorTitle}>
              MOCHA
              <br />
              MOUSSE
            </h2>
            <p style={colorDesc}>
              따뜻하고 부드러운 브라운 계열 컬러로,
              미니멀룩과 조용한 럭셔리 스타일에 잘 어울립니다.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }}>
            {["#6F4E37", "#A47551", "#D6C2A8", "#1C1C1C"].map((color) => (
              <div key={color}>
                <div style={{ height: "160px", backgroundColor: color }} />
                <p style={{ marginTop: "12px", fontWeight: 700 }}>{color}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer style={footerStyle}>
        <div>
          <h2 style={{ fontSize: "38px", marginBottom: "12px" }}>FitMe</h2>
          <p style={{ color: "#aaa" }}>
            AI Fashion Platform · Body AI · Outfit AI · Color AI · Fitting AI
          </p>
        </div>

        <div style={{ textAlign: "right", color: "#aaa" }}>
          <p>2026 FITME PROJECT</p>
          <p>Architecture Student AI Automation Project</p>
        </div>
      </footer>
    </main>
  );
}

const heroLabel = {
  letterSpacing: "5px",
  fontSize: "13px",
  marginBottom: "28px",
  color: "#d6d1c8",
};

const heroTitle = {
  fontFamily: "Georgia, serif",
  fontSize: "118px",
  lineHeight: "0.88",
  fontWeight: 500,
  marginBottom: "34px",
  letterSpacing: "-4px",
};

const heroDesc = {
  fontSize: "22px",
  lineHeight: "1.8",
  marginBottom: "36px",
  color: "#e8e3da",
};

const heroSideNav = {
  position: "absolute" as const,
  right: "76px",
  top: "50%",
  transform: "translateY(-50%)",
  textAlign: "right" as const,
};

const scrollText = {
  position: "absolute" as const,
  bottom: "34px",
  left: "76px",
  color: "rgba(255,255,255,0.7)",
  letterSpacing: "3px",
  fontSize: "12px",
};

const buttonWhite = {
  backgroundColor: "white",
  color: "black",
  padding: "18px 36px",
  textDecoration: "none",
  fontWeight: 800,
  letterSpacing: "0.5px",
};

const buttonLine = {
  border: "1px solid white",
  color: "white",
  padding: "18px 36px",
  textDecoration: "none",
  fontWeight: 800,
  letterSpacing: "0.5px",
};

const lightSection = {
  backgroundColor: "#f2eee7",
  color: "black",
  padding: "84px 76px",
};

const darkSection = {
  backgroundColor: "#080808",
  padding: "84px 76px",
};

const fittingPreviewSection = {
  backgroundColor: "#080808",
  color: "white",
  padding: "92px 76px",
};

const sectionHeader = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "end",
  marginBottom: "42px",
};

const smallLabel = {
  fontSize: "13px",
  letterSpacing: "4px",
  color: "#777",
  marginBottom: "12px",
};

const sectionTitle = {
  fontFamily: "Georgia, serif",
  fontSize: "54px",
  margin: 0,
};

const threeGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "30px",
};

const fourGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  gap: "22px",
};

const trendTopLeft = {
  position: "absolute" as const,
  top: "28px",
  left: "32px",
  color: "white",
  fontSize: "13px",
  letterSpacing: "3px",
};

const trendTopRight = {
  position: "absolute" as const,
  top: "28px",
  right: "32px",
  color: "white",
  fontSize: "14px",
};

const trendTitle = {
  color: "white",
  fontSize: "34px",
  lineHeight: "1.05",
  marginBottom: "10px",
};

const trendSub = {
  color: "rgba(255,255,255,0.78)",
  fontSize: "16px",
  marginBottom: "24px",
};

const exploreText = {
  color: "white",
  fontWeight: 700,
  letterSpacing: "1px",
};

const checkText = {
  color: "#ddd",
  fontSize: "17px",
};

const mannequinPreviewCard = {
  backgroundColor: "rgba(255,255,255,0.08)",
  border: "1px solid rgba(255,255,255,0.22)",
  backdropFilter: "blur(18px)",
  padding: "34px",
};

const mannequinStage = {
  minHeight: "500px",
  background:
    "radial-gradient(circle at center, rgba(255,255,255,0.16), rgba(255,255,255,0.03))",
  border: "1px solid rgba(255,255,255,0.18)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const miniStat = {
  backgroundColor: "rgba(255,255,255,0.08)",
  border: "1px solid rgba(255,255,255,0.15)",
  padding: "14px",
};

const miniStatLabel = {
  color: "#aaa",
  fontSize: "11px",
  letterSpacing: "2px",
  marginBottom: "8px",
};

const newsCard = {
  backgroundColor: "#f2eee7",
  color: "black",
  textDecoration: "none",
  padding: "32px",
  minHeight: "250px",
  display: "flex",
  flexDirection: "column" as const,
  justifyContent: "space-between",
};

const newsLabel = {
  color: "#777",
  fontSize: "13px",
  marginBottom: "18px",
  letterSpacing: "2px",
};

const newsTitle = {
  fontSize: "24px",
  lineHeight: "1.35",
};

const serviceCard = {
  borderLeft: "1px solid #cfc7ba",
  padding: "34px",
  color: "black",
  textDecoration: "none",
  minHeight: "270px",
  display: "flex",
  flexDirection: "column" as const,
  justifyContent: "space-between",
  backgroundColor: "rgba(255,255,255,0.35)",
};

const serviceLabel = {
  color: "#777",
  fontSize: "13px",
  marginBottom: "16px",
  letterSpacing: "2px",
};

const serviceTitle = {
  fontSize: "28px",
  marginBottom: "16px",
};

const serviceDesc = {
  color: "#666",
  lineHeight: "1.7",
};

const magazineCard = {
  height: "290px",
  backgroundColor: "#f2eee7",
  color: "black",
  textDecoration: "none",
  padding: "28px",
  display: "flex",
  flexDirection: "column" as const,
  justifyContent: "end",
};

const magazineLabel = {
  color: "#777",
  fontSize: "13px",
  marginBottom: "10px",
  letterSpacing: "2px",
};

const magazineTitle = {
  fontSize: "24px",
  marginBottom: "20px",
  lineHeight: "1.35",
};

const colorSection = {
  backgroundColor: "#f2eee7",
  color: "black",
  padding: "84px 76px",
};

const colorTitle = {
  fontFamily: "Georgia, serif",
  fontSize: "68px",
  lineHeight: "1",
  marginBottom: "28px",
};

const colorDesc = {
  fontSize: "19px",
  lineHeight: "1.8",
  color: "#555",
};

const footerStyle = {
  backgroundColor: "#050505",
  color: "white",
  padding: "54px 76px",
  display: "flex",
  justifyContent: "space-between",
};