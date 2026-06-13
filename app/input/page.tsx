"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

function InputPageContent() {
  const searchParams = useSearchParams();
  const type = searchParams.get("type") || "normal";

  const typeName: Record<string, string> = {
    thin: "마른형",
    normal: "보통형",
    muscle: "근육형",
    plus: "비만형",
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(rgba(0,0,0,0.78), rgba(0,0,0,0.78)), url('/trends/quiet-luxury/3.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px",
        color: "white",
      }}
    >
      <section
        style={{
          width: "100%",
          maxWidth: "1100px",
          display: "grid",
          gridTemplateColumns: "1.1fr 0.9fr",
          gap: "60px",
          alignItems: "center",
        }}
      >
        <div>
          <p
            style={{
              letterSpacing: "4px",
              color: "#ccc",
              fontSize: "14px",
              marginBottom: "20px",
            }}
          >
            FITME BODY DATA
          </p>

          <h1
            style={{
              fontFamily: "Georgia",
              fontSize: "76px",
              lineHeight: "1",
              marginBottom: "28px",
            }}
          >
            Input Your
            <br />
            Body Info
          </h1>

          <p
            style={{
              color: "#ddd",
              fontSize: "21px",
              lineHeight: "1.8",
              marginBottom: "35px",
            }}
          >
            선택한 체형과 신체 정보를 바탕으로
            <br />
            나에게 어울리는 핏과 컬러를 추천합니다.
          </p>

          <div
            style={{
              display: "inline-block",
              border: "1px solid rgba(255,255,255,0.35)",
              padding: "14px 22px",
              letterSpacing: "2px",
              fontWeight: "bold",
            }}
          >
            SELECTED TYPE · {typeName[type] || "보통형"}
          </div>
        </div>

        <div
          style={{
            background: "rgba(255,255,255,0.1)",
            backdropFilter: "blur(18px)",
            border: "1px solid rgba(255,255,255,0.25)",
            padding: "42px",
          }}
        >
          <p
            style={{
              letterSpacing: "3px",
              fontSize: "13px",
              color: "#ccc",
              marginBottom: "18px",
            }}
          >
            BODY MEASUREMENT
          </p>

          <h2
            style={{
              fontSize: "38px",
              marginBottom: "30px",
            }}
          >
            신체정보 입력
          </h2>

          <label style={labelStyle}>HEIGHT</label>
          <input type="number" placeholder="예: 172" style={inputStyle} />

          <label style={labelStyle}>WEIGHT</label>
          <input type="number" placeholder="예: 70" style={inputStyle} />

          <Link href={`/result?type=${type}`} style={buttonStyle}>
            AI 스타일 추천 보기 →
          </Link>
        </div>
      </section>
    </main>
  );
}

export default function InputPage() {
  return (
    <Suspense fallback={<div style={{ padding: "80px" }}>Loading...</div>}>
      <InputPageContent />
    </Suspense>
  );
}

const labelStyle = {
  display: "block",
  marginBottom: "10px",
  fontWeight: "900",
  letterSpacing: "2px",
  fontSize: "13px",
};

const inputStyle = {
  width: "100%",
  padding: "17px",
  marginBottom: "20px",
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
  padding: "18px",
  textDecoration: "none",
  fontWeight: "900",
  marginTop: "16px",
  letterSpacing: "1px",
};