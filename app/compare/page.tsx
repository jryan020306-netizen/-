"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function ComparePage() {
  const [beforeImage, setBeforeImage] = useState<string | null>(null);
  const [afterImage, setAfterImage] = useState<string | null>(null);

  useEffect(() => {
    const savedData = localStorage.getItem("fitme_fitting_data");
    const generated = localStorage.getItem("fitme_generated_mannequin");

    if (savedData) {
      const parsed = JSON.parse(savedData);
      setBeforeImage(parsed.fullBodyPreview || null);
    }

    if (generated) {
      setAfterImage(generated);
    }
  }, []);

  return (
    <main style={pageStyle}>
      <section style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <p style={labelStyle}>FITME COMPARE MODE</p>

        <h1 style={titleStyle}>
          Before
          <br />
          After
        </h1>

        <p style={descStyle}>
          사용자의 원본 사진과 AI 피팅 결과를 비교하는 화면입니다.
        </p>

        <div style={gridStyle}>
          <div style={cardStyle}>
            <p style={smallLabel}>BEFORE</p>

            {beforeImage ? (
              <img src={beforeImage} alt="Before" style={imageStyle} />
            ) : (
              <div style={emptyStyle}>원본 이미지 없음</div>
            )}
          </div>

          <div style={cardStyle}>
            <p style={smallLabel}>AFTER</p>

            {afterImage ? (
              <img src={afterImage} alt="After" style={imageStyle} />
            ) : (
              <div style={emptyStyle}>
                API 연결 전에는
                <br />
                AI 생성 이미지가 표시되지 않습니다.
              </div>
            )}
          </div>
        </div>

        <div style={buttonWrapStyle}>
          <Link href="/fitting-result" style={buttonWhite}>
            결과로 돌아가기 →
          </Link>

          <Link href="/virtual-fitting" style={buttonLine}>
            다시 생성하기 →
          </Link>

          <Link href="/" style={buttonLine}>
            홈으로 →
          </Link>
        </div>
      </section>
    </main>
  );
}

const pageStyle = {
  minHeight: "100vh",
  background:
    "linear-gradient(rgba(0,0,0,0.86), rgba(0,0,0,0.86)), url('/trends/minimal-black/3.jpg')",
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
  gridTemplateColumns: "1fr 1fr",
  gap: "28px",
};

const cardStyle = {
  backgroundColor: "rgba(255,255,255,0.1)",
  border: "1px solid rgba(255,255,255,0.25)",
  backdropFilter: "blur(16px)",
  padding: "30px",
};

const smallLabel = {
  letterSpacing: "3px",
  color: "#aaa",
  fontSize: "13px",
  marginBottom: "18px",
};

const imageStyle = {
  width: "100%",
  height: "560px",
  objectFit: "cover" as const,
  objectPosition: "center top",
  border: "1px solid rgba(255,255,255,0.25)",
};

const emptyStyle = {
  height: "560px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center" as const,
  border: "1px dashed rgba(255,255,255,0.35)",
  color: "#ccc",
  lineHeight: "1.8",
};

const buttonWrapStyle = {
  display: "flex",
  gap: "20px",
  marginTop: "42px",
  flexWrap: "wrap" as const,
};

const buttonWhite = {
  backgroundColor: "white",
  color: "black",
  padding: "18px 34px",
  textDecoration: "none",
  fontWeight: "900",
};

const buttonLine = {
  border: "1px solid white",
  color: "white",
  backgroundColor: "transparent",
  padding: "18px 34px",
  textDecoration: "none",
  fontWeight: "900",
};