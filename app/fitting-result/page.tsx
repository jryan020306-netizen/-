"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type FittingData = {
  fullBodyPreview?: string;
  height?: number;
  weight?: number;
  bodyType?: string;
  style?: string;
  topColor?: string;
  bottomColor?: string;
};

export default function FittingResultPage() {
  const [data, setData] = useState<FittingData | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const savedData = localStorage.getItem("fitme_fitting_data");
    const savedImage = localStorage.getItem("fitme_generated_mannequin");
    const savedError = localStorage.getItem("fitme_generated_mannequin_error");

    if (savedData) setData(JSON.parse(savedData));
    if (savedImage) setGeneratedImage(savedImage);
    if (savedError) setError(savedError);
  }, []);

  function saveLook() {
    if (!data) return;

    const current = localStorage.getItem("fitme_saved_looks");
    const looks = current ? JSON.parse(current) : [];

    const newLook = {
      image: generatedImage || data.fullBodyPreview,
      style: data.style || "minimal",
      height: data.height || 172,
      weight: data.weight || 70,
      bodyType: data.bodyType || "normal",
      date: new Date().toLocaleDateString("ko-KR"),
    };

    localStorage.setItem("fitme_saved_looks", JSON.stringify([newLook, ...looks]));
    setSaved(true);
  }

  if (!data) {
    return (
      <main style={pageStyle}>
        <section style={emptyCardStyle}>
          <h1 style={{ fontSize: "38px", marginBottom: "18px" }}>
            피팅 데이터가 없습니다
          </h1>

          <Link href="/virtual-fitting" style={buttonWhite}>
            피팅 정보 입력하기 →
          </Link>
        </section>
      </main>
    );
  }

  const bodyTypeName: Record<string, string> = {
    thin: "마른형",
    normal: "보통형",
    muscle: "근육형",
    plus: "비만형",
  };

  const styleName: Record<string, string> = {
    minimal: "미니멀",
    cityboy: "시티보이",
    oldmoney: "올드머니",
    street: "스트릿",
    techwear: "테크웨어",
    dandy: "댄디",
  };

  return (
    <main style={pageStyle}>
      <section style={containerStyle}>
        <p style={labelStyle}>FITME AI DRESSING ROOM</p>

        <h1 style={titleStyle}>
          AI Fitting
          <br />
          Result
        </h1>

        <p style={descStyle}>
          업로드한 사진과 신체 정보를 바탕으로 AI 피팅 결과를 구성했습니다.
        </p>

        {error && (
          <div style={errorBoxStyle}>
            <h2 style={{ fontSize: "26px", marginBottom: "12px" }}>
              이미지 생성 오류
            </h2>
            <p style={{ color: "#ddd", lineHeight: "1.7" }}>{error}</p>
          </div>
        )}

        <div style={mainGridStyle}>
          <div style={imageCardStyle}>
            <p style={smallLabel}>BEFORE PHOTO</p>

            {data.fullBodyPreview ? (
              <img src={data.fullBodyPreview} alt="전신 사진" style={imageStyle} />
            ) : (
              <div style={emptyPreviewStyle}>전신 사진 없음</div>
            )}
          </div>

          <div style={imageCardStyle}>
            <p style={smallLabel}>AI GENERATED AFTER</p>

            {generatedImage ? (
              <img src={generatedImage} alt="AI 생성 이미지" style={imageStyle} />
            ) : (
              <div style={fallbackStyle}>
                API 연결 전 미리보기 상태입니다.
                <br />
                OpenAI API 연결 후 실사형 이미지가 표시됩니다.
              </div>
            )}
          </div>
        </div>

        <div style={analysisGridStyle}>
          <div style={analysisBoxStyle}>
            <p style={smallLabel}>AI STYLE SCORE</p>
            <h2 style={{ fontSize: "72px", marginBottom: "8px" }}>94점</h2>
            <p style={{ fontSize: "28px", marginBottom: "20px" }}>★★★★★</p>

            <ScoreLine title="Body Balance" value={92} />
            <ScoreLine title="Color Match" value={95} />
            <ScoreLine title="Style Fit" value={94} />
            <ScoreLine title="Trend Match" value={91} />
          </div>

          <div style={analysisBoxStyle}>
            <p style={smallLabel}>AI COMMENT</p>

            <h2 style={{ fontSize: "32px", marginBottom: "18px" }}>
              추천 코디 방향
            </h2>

            <p style={commentText}>
              선택한 체형과 스타일 정보를 기준으로 전체 실루엣을 정리했습니다.
              {styleName[data.style || "minimal"]} 스타일은 현재 체형에 자연스럽게 어울리며,
              상의와 하의의 색상 대비가 안정적인 편입니다.
            </p>

            <div style={tipBoxStyle}>
              <p>✔ 추천 스타일: {styleName[data.style || "minimal"]}</p>
              <p>✔ 체형 타입: {bodyTypeName[data.bodyType || "normal"]}</p>
              <p>✔ 추천 색상: 블랙 · 아이보리 · 네이비</p>
              <p>✔ 추천 아이템: 오버핏 셔츠 · 와이드 슬랙스 · 로퍼</p>
            </div>
          </div>
        </div>

        <div style={buttonWrapStyle}>
          <button onClick={saveLook} style={buttonWhite}>
            {saved ? "저장 완료 ✓" : "My Closet 저장하기 ❤️"}
          </button>

          <Link href="/compare" style={buttonLine}>
            Before / After 비교 →
          </Link>

          <Link href="/my-closet" style={buttonLine}>
            My Closet 보기 →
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

function ScoreLine({ title, value }: { title: string; value: number }) {
  return (
    <div style={{ marginBottom: "18px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
        <p>{title}</p>
        <p>{value}%</p>
      </div>

      <div style={{ height: "10px", backgroundColor: "rgba(255,255,255,0.18)" }}>
        <div style={{ width: `${value}%`, height: "10px", backgroundColor: "white" }} />
      </div>
    </div>
  );
}

const pageStyle = {
  minHeight: "100vh",
  background:
    "linear-gradient(rgba(0,0,0,0.86), rgba(0,0,0,0.86)), url('/trends/quiet-luxury/3.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  color: "white",
  padding: "90px 76px",
};

const containerStyle = { maxWidth: "1240px", margin: "0 auto" };

const emptyCardStyle = {
  maxWidth: "620px",
  margin: "120px auto",
  backgroundColor: "rgba(255,255,255,0.1)",
  border: "1px solid rgba(255,255,255,0.25)",
  padding: "42px",
  textAlign: "center" as const,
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

const errorBoxStyle = {
  backgroundColor: "rgba(180,0,0,0.25)",
  border: "1px solid rgba(255,120,120,0.45)",
  padding: "28px",
  marginBottom: "28px",
};

const mainGridStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "28px",
  marginBottom: "28px",
};

const imageCardStyle = {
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
  height: "520px",
  objectFit: "cover" as const,
  objectPosition: "center top",
  border: "1px solid rgba(255,255,255,0.25)",
};

const emptyPreviewStyle = {
  height: "520px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  border: "1px dashed rgba(255,255,255,0.35)",
  color: "#ccc",
};

const fallbackStyle = {
  height: "520px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center" as const,
  border: "1px dashed rgba(255,255,255,0.35)",
  color: "#ccc",
  lineHeight: "1.8",
};

const analysisGridStyle = {
  display: "grid",
  gridTemplateColumns: "0.9fr 1.1fr",
  gap: "28px",
  marginBottom: "28px",
};

const analysisBoxStyle = {
  backgroundColor: "rgba(255,255,255,0.1)",
  border: "1px solid rgba(255,255,255,0.25)",
  backdropFilter: "blur(16px)",
  padding: "34px",
};

const commentText = {
  color: "#ddd",
  fontSize: "18px",
  lineHeight: "1.8",
  marginBottom: "24px",
};

const tipBoxStyle = {
  backgroundColor: "rgba(255,255,255,0.08)",
  border: "1px solid rgba(255,255,255,0.18)",
  padding: "22px",
  color: "#ddd",
  lineHeight: "1.9",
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
};