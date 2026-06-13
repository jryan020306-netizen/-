"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

function ResultPageContent() {
  const searchParams = useSearchParams();
  const type = searchParams.get("type") || "normal";

  const data: Record<string, any> = {
    thin: {
      title: "마른형 스타일 리포트",
      score: 84,
      style: "레이어드룩 · 오버핏 캐주얼 · 니트 스타일",
      top: "오버핏 셔츠, 두께감 있는 니트, 레이어드 티셔츠",
      bottom: "와이드 데님, 벌룬 팬츠, 핀턱 슬랙스",
      color: "아이보리 · 베이지 · 브라운 · 라이트그레이",
      tip: "너무 딱 붙는 옷보다 볼륨감 있는 실루엣이 좋습니다.",
      bg: "/trends/quiet-luxury/4.jpg",
    },
    normal: {
      title: "보통형 스타일 리포트",
      score: 87,
      style: "미니멀룩 · 캐주얼룩 · 댄디룩",
      top: "무지 티셔츠, 네이비 셔츠, 깔끔한 맨투맨",
      bottom: "세미와이드 데님, 슬랙스, 치노 팬츠",
      color: "블랙 · 네이비 · 차콜 · 아이보리",
      tip: "대부분의 스타일이 잘 어울려 깔끔한 색 조합이 좋습니다.",
      bg: "/trends/minimal-black/3.jpg",
    },
    muscle: {
      title: "근육형 스타일 리포트",
      score: 89,
      style: "미니멀룩 · 머슬핏 캐주얼 · 포멀 캐주얼",
      top: "핏 좋은 반팔, 오픈카라 셔츠, 니트 폴로",
      bottom: "테이퍼드 팬츠, 스트레이트 데님, 슬림 슬랙스",
      color: "블랙 · 화이트 · 카키 · 딥네이비",
      tip: "상체가 너무 부각되지 않도록 깔끔한 핏을 추천합니다.",
      bg: "/trends/tech-wear/1.jpg",
    },
    plus: {
      title: "비만형 스타일 리포트",
      score: 86,
      style: "오버핏 캐주얼 · 스트릿룩 · 체형 보완룩",
      top: "오버핏 셔츠, 어두운 컬러 맨투맨, 긴 기장 아우터",
      bottom: "와이드 슬랙스, 스트레이트 팬츠, 어두운 데님",
      color: "블랙 · 차콜 · 딥그린 · 네이비",
      tip: "상하의 색을 비슷하게 맞추면 더 길고 슬림해 보입니다.",
      bg: "/trends/minimal-black/1.jpg",
    },
  };

  const result = data[type] || data.normal;

  return (
    <main
      style={{
        minHeight: "100vh",
        background: `linear-gradient(rgba(0,0,0,0.82), rgba(0,0,0,0.82)), url('${result.bg}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "white",
        padding: "90px 76px",
      }}
    >
      <section style={{ maxWidth: "1180px", margin: "0 auto" }}>
        <p
          style={{
            letterSpacing: "4px",
            color: "#ccc",
            fontSize: "14px",
            marginBottom: "20px",
          }}
        >
          FITME AI STYLE REPORT
        </p>

        <h1
          style={{
            fontFamily: "Georgia",
            fontSize: "76px",
            lineHeight: "1",
            marginBottom: "28px",
          }}
        >
          {result.title}
        </h1>

        <p
          style={{
            color: "#ddd",
            fontSize: "21px",
            lineHeight: "1.8",
            marginBottom: "42px",
          }}
        >
          선택한 체형과 입력한 신체 정보를 기반으로
          <br />
          어울리는 핏, 컬러, 아이템을 분석했습니다.
        </p>

        <div
          style={{
            backgroundColor: "white",
            color: "black",
            padding: "40px",
            marginBottom: "30px",
          }}
        >
          <p style={{ color: "#777", letterSpacing: "3px", fontSize: "13px" }}>
            STYLE MATCH SCORE
          </p>

          <h2 style={{ fontSize: "86px", margin: "10px 0" }}>
            {result.score}점
          </h2>

          <div
            style={{
              width: "100%",
              height: "12px",
              backgroundColor: "#ddd",
              marginTop: "20px",
            }}
          >
            <div
              style={{
                width: `${result.score}%`,
                height: "12px",
                backgroundColor: "#111",
              }}
            />
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "24px",
          }}
        >
          <Card title="추천 스타일" text={result.style} />
          <Card title="추천 상의" text={result.top} />
          <Card title="추천 하의" text={result.bottom} />
          <Card title="추천 컬러" text={result.color} />
        </div>

        <div
          style={{
            marginTop: "24px",
            backgroundColor: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.25)",
            padding: "34px",
          }}
        >
          <h2 style={{ fontSize: "30px", marginBottom: "16px" }}>
            AI Styling Tip
          </h2>

          <p style={{ color: "#ddd", fontSize: "18px", lineHeight: "1.8" }}>
            {result.tip}
          </p>
        </div>

        <div style={{ display: "flex", gap: "20px", marginTop: "40px" }}>
          <Link href="/upload" style={buttonWhite}>
            전신 사진으로 코디 평가하기 →
          </Link>

          <Link href="/personal-color" style={buttonLine}>
            퍼스널 컬러 진단 →
          </Link>
        </div>
      </section>
    </main>
  );
}

export default function ResultPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ResultPageContent />
    </Suspense>
  );
}

function Card({ title, text }: { title: string; text: string }) {
  return (
    <div
      style={{
        backgroundColor: "rgba(255,255,255,0.1)",
        border: "1px solid rgba(255,255,255,0.25)",
        padding: "32px",
        backdropFilter: "blur(14px)",
      }}
    >
      <p
        style={{
          color: "#aaa",
          letterSpacing: "3px",
          fontSize: "13px",
          marginBottom: "14px",
        }}
      >
        AI ANALYSIS
      </p>

      <h2 style={{ fontSize: "30px", marginBottom: "14px" }}>{title}</h2>

      <p style={{ color: "#ddd", fontSize: "18px", lineHeight: "1.7" }}>
        {text}
      </p>
    </div>
  );
}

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
  padding: "18px 34px",
  textDecoration: "none",
  fontWeight: "900",
};