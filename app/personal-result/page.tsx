"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type PersonalColorResult = {
  season?: string;
  confidence?: number;
  skinTone?: string;
  bestColors?: string;
  avoidColors?: string;
  fashionTip?: string;
  makeupTip?: string;
  summary?: string;
  error?: string;
};

export default function PersonalResultPage() {
  const [result, setResult] = useState<PersonalColorResult | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("fitme_personal_color");
    if (saved) setResult(JSON.parse(saved));
  }, []);

  if (!result) {
    return (
      <main style={pageStyle}>
        <section style={emptyCardStyle}>
          <h1 style={emptyTitleStyle}>진단 결과가 없습니다</h1>
          <p style={emptyTextStyle}>
            먼저 얼굴 또는 상반신 사진을 업로드해주세요.
          </p>

          <Link href="/personal-color" style={buttonWhite}>
            사진 업로드하기 →
          </Link>
        </section>
      </main>
    );
  }

  if (result.error) {
    return (
      <main style={pageStyle}>
        <section style={emptyCardStyle}>
          <p style={labelStyle}>FITME COLOR AI</p>

          <h1 style={emptyTitleStyle}>
            퍼스널 컬러 분석 오류
          </h1>

          <p style={emptyTextStyle}>
            {result.error}
          </p>

          <Link href="/personal-color" style={buttonWhite}>
            다시 업로드하기 →
          </Link>
        </section>
      </main>
    );
  }

  const confidence = result.confidence || 75;

  return (
    <main style={pageStyle}>
      <section style={containerStyle}>
        <p style={labelStyle}>FITME AI COLOR REPORT</p>

        <h1 style={titleStyle}>
          Personal Color
          <br />
          Report
        </h1>

        <p style={descStyle}>
          업로드한 얼굴 또는 상반신 사진을 바탕으로 피부톤,
          <br />
          어울리는 색상, 피해야 할 색상, 스타일링 방향을 분석했습니다.
        </p>

        <div style={mainResultCardStyle}>
          <div>
            <p style={blackLabelStyle}>
              COLOR TYPE
            </p>

            <h2 style={seasonStyle}>
              {result.season || "분석 대기"}
            </h2>

            <p style={summaryStyle}>
              {result.summary || "퍼스널 컬러 분석 결과를 불러오는 중입니다."}
            </p>
          </div>

          <div>
            <p style={gaugeLabelStyle}>
              분석 신뢰도
            </p>

            <h3 style={confidenceStyle}>
              {confidence}%
            </h3>

            <div style={gaugeBgStyle}>
              <div
                style={{
                  ...gaugeBarStyle,
                  width: `${confidence}%`,
                }}
              />
            </div>

            <p style={gaugeDescStyle}>
              사진 조명, 배경, 피부 노출 정도에 따라 결과는 달라질 수 있습니다.
            </p>
          </div>
        </div>

        <div style={paletteWrapStyle}>
          <ColorBox color="#F2EEE7" label="SOFT" />
          <ColorBox color="#D6C2A8" label="WARM" />
          <ColorBox color="#6F4E37" label="MOCHA" />
          <ColorBox color="#0B1F3A" label="NAVY" />
        </div>

        <div style={infoGridStyle}>
          <InfoCard title="피부 톤 분석" text={result.skinTone || "분석 대기"} />

          <InfoCard
            title="잘 어울리는 색상"
            text={result.bestColors || "분석 대기"}
            light
          />

          <InfoCard
            title="피하면 좋은 색상"
            text={result.avoidColors || "분석 대기"}
          />

          <InfoCard
            title="패션 코디 팁"
            text={result.fashionTip || "분석 대기"}
          />

          <InfoCard
            title="메이크업 / 헤어 팁"
            text={result.makeupTip || "분석 대기"}
            light
          />

          <InfoCard
            title="종합 진단"
            text={result.summary || "분석 대기"}
          />
        </div>

        <div style={detailBoxStyle}>
          <h2 style={detailTitleStyle}>AI Color Detail</h2>

          <ScoreLine title="Skin Tone Match" value={confidence} />
          <ScoreLine title="Color Harmony" value={confidence - 4} />
          <ScoreLine title="Fashion Usability" value={confidence - 2} />
          <ScoreLine title="Style Confidence" value={confidence - 6} />
        </div>

        <div style={buttonWrapStyle}>
          <Link href="/personal-color" style={buttonWhite}>
            다시 진단하기 →
          </Link>

          <Link href="/upload" style={buttonLine}>
            코디 평가하기 →
          </Link>

          <Link href="/" style={buttonLine}>
            홈으로 →
          </Link>
        </div>
      </section>
    </main>
  );
}

function ColorBox({ color, label }: { color: string; label: string }) {
  return (
    <div>
      <div
        style={{
          height: "150px",
          backgroundColor: color,
          border: "1px solid rgba(255,255,255,0.25)",
        }}
      />

      <p
        style={{
          marginTop: "12px",
          color: "#ddd",
          letterSpacing: "2px",
          fontWeight: 800,
        }}
      >
        {label}
      </p>
    </div>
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
      <p
        style={{
          color: light ? "#777" : "#aaa",
          letterSpacing: "3px",
          fontSize: "13px",
          marginBottom: "14px",
        }}
      >
        AI COLOR ANALYSIS
      </p>

      <h2 style={{ fontSize: "28px", marginBottom: "14px" }}>
        {title}
      </h2>

      <p
        style={{
          color: light ? "#555" : "#ddd",
          fontSize: "18px",
          lineHeight: "1.75",
        }}
      >
        {text}
      </p>
    </div>
  );
}

function ScoreLine({ title, value }: { title: string; value: number }) {
  const safeValue = Math.max(60, Math.min(100, value));

  return (
    <div style={{ marginBottom: "20px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "8px",
        }}
      >
        <p>{title}</p>
        <p>{safeValue}%</p>
      </div>

      <div
        style={{
          width: "100%",
          height: "10px",
          backgroundColor: "rgba(255,255,255,0.16)",
        }}
      >
        <div
          style={{
            width: `${safeValue}%`,
            height: "10px",
            backgroundColor: "white",
          }}
        />
      </div>
    </div>
  );
}

const pageStyle = {
  minHeight: "100vh",
  background:
    "linear-gradient(rgba(0,0,0,0.84), rgba(0,0,0,0.84)), url('/trends/quiet-luxury/4.jpg')",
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

const mainResultCardStyle = {
  backgroundColor: "white",
  color: "black",
  padding: "42px",
  marginBottom: "28px",
  display: "grid",
  gridTemplateColumns: "1.2fr 0.8fr",
  gap: "50px",
  alignItems: "center",
};

const blackLabelStyle = {
  color: "#777",
  letterSpacing: "3px",
  fontSize: "13px",
};

const seasonStyle = {
  fontSize: "58px",
  margin: "14px 0 10px",
};

const summaryStyle = {
  color: "#555",
  lineHeight: "1.7",
};

const gaugeLabelStyle = {
  color: "#777",
  marginBottom: "14px",
};

const confidenceStyle = {
  fontSize: "48px",
  marginBottom: "18px",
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

const paletteWrapStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  gap: "18px",
  marginBottom: "28px",
};

const infoGridStyle = {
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