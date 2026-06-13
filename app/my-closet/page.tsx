"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type SavedLook = {
  image?: string;
  style?: string;
  height?: number;
  weight?: number;
  bodyType?: string;
  date?: string;
};

export default function MyClosetPage() {
  const [looks, setLooks] = useState<SavedLook[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("fitme_saved_looks");

    if (saved) {
      setLooks(JSON.parse(saved));
    }
  }, []);

  function clearCloset() {
    localStorage.removeItem("fitme_saved_looks");
    setLooks([]);
  }

  return (
    <main style={pageStyle}>
      <section style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <p style={labelStyle}>FITME MY CLOSET</p>

        <h1 style={titleStyle}>
          Saved
          <br />
          Looks
        </h1>

        <p style={descStyle}>
          AI Dressing Room에서 생성한 코디를 저장하고 다시 확인할 수 있습니다.
        </p>

        <div style={{ display: "flex", gap: "18px", marginBottom: "40px" }}>
          <Link href="/virtual-fitting" style={buttonWhite}>
            새 코디 만들기 →
          </Link>

          <button onClick={clearCloset} style={buttonLine}>
            전체 삭제
          </button>
        </div>

        {looks.length === 0 ? (
          <div style={emptyBoxStyle}>
            <h2 style={{ fontSize: "34px", marginBottom: "16px" }}>
              저장된 코디가 없습니다
            </h2>

            <p style={{ color: "#ddd", marginBottom: "28px" }}>
              AI Dressing Room에서 코디를 생성한 뒤 저장해보세요.
            </p>

            <Link href="/virtual-fitting" style={buttonWhite}>
              AI Dressing Room 이동 →
            </Link>
          </div>
        ) : (
          <div style={gridStyle}>
            {looks.map((look, index) => (
              <div key={index} style={cardStyle}>
                {look.image ? (
                  <img
                    src={look.image}
                    alt="저장된 코디"
                    style={imageStyle}
                  />
                ) : (
                  <div style={noImageStyle}>이미지 없음</div>
                )}

                <div style={{ padding: "22px" }}>
                  <p style={cardLabel}>LOOK {index + 1}</p>

                  <h2 style={{ fontSize: "26px", marginBottom: "12px" }}>
                    {look.style || "AI Style"}
                  </h2>

                  <p style={cardText}>
                    {look.height}cm · {look.weight}kg · {look.bodyType}
                  </p>

                  <p style={{ color: "#777", marginTop: "14px" }}>
                    {look.date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

const pageStyle = {
  minHeight: "100vh",
  background:
    "linear-gradient(rgba(0,0,0,0.86), rgba(0,0,0,0.86)), url('/trends/minimal-black/2.jpg')",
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
  marginBottom: "36px",
};

const buttonWhite = {
  backgroundColor: "white",
  color: "black",
  padding: "18px 34px",
  textDecoration: "none",
  fontWeight: "900",
  border: "none",
  cursor: "pointer",
};

const buttonLine = {
  border: "1px solid white",
  color: "white",
  backgroundColor: "transparent",
  padding: "18px 34px",
  textDecoration: "none",
  fontWeight: "900",
  cursor: "pointer",
};

const emptyBoxStyle = {
  backgroundColor: "rgba(255,255,255,0.1)",
  border: "1px solid rgba(255,255,255,0.25)",
  backdropFilter: "blur(16px)",
  padding: "42px",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "24px",
};

const cardStyle = {
  backgroundColor: "#f2eee7",
  color: "black",
};

const imageStyle = {
  width: "100%",
  height: "360px",
  objectFit: "cover" as const,
};

const noImageStyle = {
  height: "360px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#ddd",
};

const cardLabel = {
  color: "#777",
  fontSize: "13px",
  letterSpacing: "2px",
  marginBottom: "10px",
};

const cardText = {
  color: "#555",
  lineHeight: "1.6",
};