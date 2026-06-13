"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function PersonalColorPage() {
  const router = useRouter();

  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  async function analyzePersonalColor() {
    if (!file) {
      alert("얼굴 또는 상반신 사진을 먼저 선택해주세요.");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("image", file);

    const res = await fetch("/api/personal-color", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    localStorage.setItem("fitme_personal_color", JSON.stringify(data));

    router.push("/loading-analysis?mode=color");
  }

  return (
    <main style={pageStyle}>
      <section style={sectionStyle}>
        <div>
          <p style={labelStyle}>FITME COLOR AI</p>

          <h1 style={titleStyle}>
            Personal
            <br />
            Color
            <br />
            Analysis
          </h1>

          <p style={descStyle}>
            얼굴 또는 상반신 사진을 업로드하면 AI가 피부톤,
            <br />
            웜톤/쿨톤 경향, 어울리는 색상과 스타일링 방향을 분석합니다.
          </p>

          <div style={standardBoxStyle}>
            <h2 style={{ fontSize: "28px", marginBottom: "18px" }}>
              분석 기준
            </h2>

            <p style={standardText}>01 · 피부 명도와 채도</p>
            <p style={standardText}>02 · 웜톤 / 쿨톤 경향</p>
            <p style={standardText}>03 · 어울리는 컬러 팔레트</p>
            <p style={standardText}>04 · 패션 / 헤어 / 메이크업 팁</p>
          </div>
        </div>

        <div style={uploadCardStyle}>
          <p style={smallLabelStyle}>IMAGE UPLOAD</p>

          <h2 style={{ fontSize: "36px", marginBottom: "28px" }}>
            얼굴 / 상반신 사진
          </h2>

          <input
            type="file"
            accept="image/*"
            style={fileInputStyle}
            onChange={(e) => {
              const selectedFile = e.target.files?.[0];

              if (selectedFile) {
                setFile(selectedFile);
                setPreview(URL.createObjectURL(selectedFile));
              }
            }}
          />

          {preview ? (
            <div style={{ marginBottom: "24px" }}>
              <p style={{ marginBottom: "12px", fontWeight: 800 }}>
                업로드한 사진 미리보기
              </p>

              <img
                src={preview}
                alt="퍼스널 컬러 분석용 사진"
                style={{
                  width: "100%",
                  maxHeight: "430px",
                  objectFit: "cover",
                  border: "1px solid rgba(255,255,255,0.25)",
                }}
              />
            </div>
          ) : (
            <div style={emptyPreviewStyle}>
              사진을 선택하면 미리보기가 표시됩니다
            </div>
          )}

          <button
            onClick={analyzePersonalColor}
            disabled={loading}
            style={{
              width: "100%",
              backgroundColor: "white",
              color: "black",
              padding: "18px",
              border: "none",
              fontWeight: 900,
              cursor: "pointer",
              opacity: loading ? 0.6 : 1,
              fontSize: "16px",
            }}
          >
            {loading ? "AI가 퍼스널 컬러를 분석 중입니다..." : "퍼스널 컬러 진단하기 →"}
          </button>

          <p style={noticeStyle}>
            Gemini API 결제 연결 후 실제 이미지 기반 퍼스널 컬러 분석이 작동합니다.
          </p>
        </div>
      </section>
    </main>
  );
}

const pageStyle = {
  minHeight: "100vh",
  background:
    "linear-gradient(rgba(0,0,0,0.84), rgba(0,0,0,0.84)), url('/trends/quiet-luxury/5.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  color: "white",
  padding: "90px 76px",
};

const sectionStyle = {
  maxWidth: "1180px",
  margin: "0 auto",
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "60px",
  alignItems: "center",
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
  marginBottom: "38px",
};

const standardBoxStyle = {
  border: "1px solid rgba(255,255,255,0.25)",
  padding: "28px",
  backgroundColor: "rgba(255,255,255,0.08)",
  backdropFilter: "blur(14px)",
};

const standardText = {
  color: "#ddd",
  fontSize: "17px",
  marginBottom: "12px",
};

const uploadCardStyle = {
  backgroundColor: "rgba(255,255,255,0.1)",
  border: "1px solid rgba(255,255,255,0.25)",
  backdropFilter: "blur(18px)",
  padding: "38px",
};

const smallLabelStyle = {
  letterSpacing: "3px",
  fontSize: "13px",
  color: "#ccc",
  marginBottom: "18px",
};

const fileInputStyle = {
  width: "100%",
  backgroundColor: "white",
  color: "black",
  padding: "16px",
  marginBottom: "22px",
};

const emptyPreviewStyle = {
  height: "320px",
  border: "1px dashed rgba(255,255,255,0.35)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: "24px",
  color: "#ccc",
};

const noticeStyle = {
  color: "#ccc",
  fontSize: "13px",
  lineHeight: "1.7",
  marginTop: "18px",
};