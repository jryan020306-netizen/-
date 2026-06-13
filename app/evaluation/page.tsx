"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type AnalysisResult = {
  score?: number;
  grade?: string;
  topColor?: string;
  bottomColor?: string;
  style?: string;
  good?: string;
  bad?: string;
  recommend?: string;
  error?: string;
};

export default function EvaluationPage() {
  const [result, setResult] = useState<AnalysisResult | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("fitme_result");
    if (saved) setResult(JSON.parse(saved));
  }, []);

  if (!result) {
    return (
      <main style={pageStyle}>
        <section style={emptyCardStyle}>
          <h1 style={emptyTitleStyle}>분석 결과가 없습니다</h1>
          <p style={emptyTextStyle}>먼저 전신 코디 사진을 업로드해주세요.</p>
          <Link href="/upload" style={buttonWhite}>사진 업로드하기 →</Link>
        </section>
      </main>
    );
  }

  if (result.error) {
    return (
      <main style={pageStyle}>
        <section style={emptyCardStyle}>
          <p style={labelStyle}>FITME OUTFIT AI</p>
          <h1 style={emptyTitleStyle}>AI 분석 오류</h1>
          <p style={emptyTextStyle}>{result.error}</p>
          <Link href="/upload" style={buttonWhite}>다시 업로드하기 →</Link>
        </section>
      </main>
    );
  }

  const score = result.score || 80;

  return (
    <main style={pageStyle}>
      <section style={containerStyle}>
        <p style={labelStyle}>FITME AI OUTFIT REPORT</p>

        <h1 style={titleStyle}>
          Outfit Analysis
          <br />
          Report
        </h1>

        <p style={descStyle}>
          업로드한 전신 코디 사진을 바탕으로 색감, 핏, 실루엣,
          <br />
          스타일 통일감을 분석한 결과입니다.
        </p>

        <div style={scoreCardStyle}>
          <div>
            <p style={blackLabelStyle}>OUTFIT MATCH SCORE</p>

            <h2 style={scoreStyle}>{score}점</h2>

            <h3 style={gradeStyle}>
              등급 {result.grade || "B"}
            </h3>
          </div>

          <div>
            <p style={gaugeLabelStyle}>분석 게이지</p>

            <div style={gaugeBgStyle}>
              <div style={{ ...gaugeBarStyle, width: `${score}%` }} />
            </div>

            <p style={gaugeDescStyle}>
              점수는 색상 조화, 실루엣, 체형 보완, 스타일 통일감을 기준으로 계산됩니다.
            </p>
          </div>
        </div>

        <div style={colorGridStyle}>
          <InfoCard title="인식한 상의 색상" text={result.topColor || "분석 대기"} />
          <InfoCard title="인식한 하의 색상" text={result.bottomColor || "분석 대기"} />
        </div>

        <div style={analysisGridStyle}>
          <InfoCard title="전체 스타일" text={result.style || "분석 대기"} />
          <InfoCard title="장점" text={result.good || "분석 대기"} />
          <InfoCard title="보완점" text={result.bad || "분석 대기"} />
          <InfoCard title="추천 아이템" text={result.recommend || "분석 대기"} light />
        </div>

        <div style={detailBoxStyle}>
          <h2 style={detailTitleStyle}>AI Detail Score</h2>

          <ScoreLine title="Color Match" value={score - 2} />
          <ScoreLine title="Silhouette" value={score - 5} />
          <ScoreLine title="Trend Fit" value={score - 3} />
          <ScoreLine title="Balance" value={score} />
        </div>

        <div style={buttonWrapStyle}>
          <Link href="/upload" style={buttonWhite}>
            다시 평가하기 →
          </Link>

          <Link href="/personal-color" style={buttonLine}>
            퍼스널 컬러 진단 →
          </Link>

          <Link href="/" style={buttonLine}>
            홈으로 →
          </Link>
        </div>
      </section>
    </main>
  );
}

function InfoCard({
  title,
  text,
  light,
}: {
  title: string;
  text: string;
  light?: boolean;
}) {
  return (
    <div
      style={{
        backgroundColor: light ? "#f2eee7" : "rgba(255,255,255,0.1)",
        color: light ? "black" : "white",
        border: light ? "none" : "1px solid rgba(255,255,255,0.25)",
        padding: "32px",
        backdropFilter: light ? "none" : "blur(14px)",
      }}
    >
      <p style={{ color: light ? "#777" : "#aaa", letterSpacing: "3px", fontSize: "13px", marginBottom: "14px" }}>
        AI ANALYSIS
      </p>

      <h2 style={{ fontSize: "28px", marginBottom: "14px" }}>{title}</h2>

      <p style={{ color: light ? "#555" : "#ddd", fontSize: "18px", lineHeight: "1.75" }}>
        {text}
      </p>
    </div>
  );
}

function ScoreLine({ title, value }: { title: string; value: number }) {
  const safeValue = Math.max(60, Math.min(100, value));

  return (
    <div style={{ marginBottom: "20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
        <p>{title}</p>
        <p>{safeValue}%</p>
      </div>

      <div style={{ width: "100%", height: "10px", backgroundColor: "rgba(255,255,255,0.16)" }}>
        <div style={{ width: `${safeValue}%`, height: "10px", backgroundColor: "white" }} />
      </div>
    </div>
  );
}

const pageStyle = {
  minHeight: "100vh",
  background:
    "linear-gradient(rgba(0,0,0,0.84), rgba(0,0,0,0.84)), url('/trends/tech-wear/3.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  color: "white",
  padding: "90px 76px",
};

const containerStyle = {
  maxWidth: "1180px",
  margin: "0 auto",
};

const emptyCardStyle = {
  maxWidth: "620px",
  margin: "120px auto",
  backgroundColor: "rgba(255,255,255,0.1)",
  border: "1px solid rgba(255,255,255,0.25)",
  backdropFilter: "blur(16px)",
  padding: "42px",
  textAlign: "center" as const,
};

const emptyTitleStyle = {
  fontSize: "38px",
  marginBottom: "18px",
};

const emptyTextStyle = {
  color: "#ddd",
  lineHeight: "1.7",
  marginBottom: "30px",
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
  lineHeight: "1",
  marginBottom: "28px",
};

const descStyle = {
  color: "#ddd",
  fontSize: "21px",
  lineHeight: "1.8",
  marginBottom: "42px",
};

const scoreCardStyle = {
  backgroundColor: "white",
  color: "black",
  padding: "42px",
  marginBottom: "28px",
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "50px",
  alignItems: "center",
};

const blackLabelStyle = {
  color: "#777",
  letterSpacing: "3px",
  fontSize: "13px",
};

const scoreStyle = {
  fontSize: "92px",
  margin: "12px 0 0",
};

const gradeStyle = {
  fontSize: "36px",
  marginTop: "8px",
};

const gaugeLabelStyle = {
  color: "#777",
  marginBottom: "14px",
};

const gaugeBgStyle = {
  width: "100%",
  height: "14px",
  backgroundColor: "#ddd",
};

const gaugeBarStyle = {
  height: "14px",
  backgroundColor: "#111",
};

const gaugeDescStyle = {
  marginTop: "18px",
  color: "#555",
  lineHeight: "1.7",
};

const colorGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(2, 1fr)",
  gap: "24px",
  marginBottom: "24px",
};

const analysisGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(2, 1fr)",
  gap: "24px",
};

const detailBoxStyle = {
  marginTop: "28px",
  backgroundColor: "rgba(255,255,255,0.1)",
  border: "1px solid rgba(255,255,255,0.25)",
  backdropFilter: "blur(14px)",
  padding: "34px",
};

const detailTitleStyle = {
  fontSize: "32px",
  marginBottom: "26px",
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
  padding: "18px 34px",
  textDecoration: "none",
  fontWeight: "900",
};