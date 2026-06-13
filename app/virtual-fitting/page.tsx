"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function VirtualFittingPage() {
  const router = useRouter();

  const [fullBodyFile, setFullBodyFile] = useState<File | null>(null);
  const [fullBodyPreview, setFullBodyPreview] = useState<string | null>(null);

  const [height, setHeight] = useState(172);
  const [weight, setWeight] = useState(70);
  const [bodyType, setBodyType] = useState("normal");
  const [style, setStyle] = useState("minimal");
  const [topColor, setTopColor] = useState("#111111");
  const [bottomColor, setBottomColor] = useState("#e8dfcf");

  const [loading, setLoading] = useState(false);

  async function generateMannequin() {
    if (!fullBodyFile || !fullBodyPreview) {
      alert("전신 사진을 먼저 업로드해주세요.");
      return;
    }

    setLoading(true);

    localStorage.setItem(
      "fitme_fitting_data",
      JSON.stringify({
        fullBodyPreview,
        height,
        weight,
        bodyType,
        style,
        topColor,
        bottomColor,
      })
    );

    const formData = new FormData();
    formData.append("fullBodyImage", fullBodyFile);
    formData.append("height", String(height));
    formData.append("weight", String(weight));
    formData.append("bodyType", bodyType);
    formData.append("style", style);
    formData.append("topColor", topColor);
    formData.append("bottomColor", bottomColor);

    try {
      const res = await fetch("/api/generate-mannequin", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.image) {
        localStorage.setItem("fitme_generated_mannequin", data.image);
      } else {
        localStorage.setItem("fitme_generated_mannequin_error", data.error || "이미지 생성 실패");
      }
    } catch (error: any) {
      localStorage.setItem(
        "fitme_generated_mannequin_error",
        error.message || "이미지 생성 중 오류가 발생했습니다."
      );
    }

    router.push("/fitting-loading");
  }

  return (
    <main style={pageStyle}>
      <section style={sectionStyle}>
        <div>
          <p style={labelStyle}>FITME AI DRESSING ROOM</p>

          <h1 style={titleStyle}>
            AI Virtual
            <br />
            Fitting
            <br />
            Studio
          </h1>

          <p style={descStyle}>
            전신 사진과 신체 정보를 바탕으로 OpenAI Image API가
            <br />
            실사형 피팅 이미지를 생성하도록 연결하는 페이지입니다.
          </p>

          <div style={infoBoxStyle}>
            <h2 style={{ fontSize: "28px", marginBottom: "18px" }}>
              생성 흐름
            </h2>

            <p style={infoText}>01 · 전신 사진 업로드</p>
            <p style={infoText}>02 · 키, 몸무게, 체형 입력</p>
            <p style={infoText}>03 · 원하는 스타일과 색상 선택</p>
            <p style={infoText}>04 · OpenAI Image API로 실사형 피팅 이미지 생성</p>
          </div>
        </div>

        <div style={formCardStyle}>
          <p style={smallLabelStyle}>PHOTO & BODY DATA</p>

          <h2 style={{ fontSize: "36px", marginBottom: "26px" }}>
            피팅 정보 입력
          </h2>

          <label style={inputLabel}>FULL BODY PHOTO</label>
          <input
            type="file"
            accept="image/*"
            style={inputStyle}
            onChange={(e) => {
              const file = e.target.files?.[0];

              if (file) {
                setFullBodyFile(file);
                setFullBodyPreview(URL.createObjectURL(file));
              }
            }}
          />

          {fullBodyPreview && (
            <img
              src={fullBodyPreview}
              alt="전신 사진"
              style={previewImageStyle}
            />
          )}

          <div style={twoGridStyle}>
            <div>
              <label style={inputLabel}>HEIGHT</label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
                style={inputStyle}
              />
            </div>

            <div>
              <label style={inputLabel}>WEIGHT</label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                style={inputStyle}
              />
            </div>
          </div>

          <label style={inputLabel}>BODY TYPE</label>
          <select
            value={bodyType}
            onChange={(e) => setBodyType(e.target.value)}
            style={inputStyle}
          >
            <option value="thin">마른형</option>
            <option value="normal">보통형</option>
            <option value="muscle">근육형</option>
            <option value="plus">비만형</option>
          </select>

          <label style={inputLabel}>STYLE</label>
          <select
            value={style}
            onChange={(e) => setStyle(e.target.value)}
            style={inputStyle}
          >
            <option value="minimal">미니멀</option>
            <option value="cityboy">시티보이</option>
            <option value="oldmoney">올드머니</option>
            <option value="street">스트릿</option>
            <option value="techwear">테크웨어</option>
            <option value="dandy">댄디</option>
          </select>

          <div style={twoGridStyle}>
            <div>
              <label style={inputLabel}>TOP COLOR</label>
              <input
                type="color"
                value={topColor}
                onChange={(e) => setTopColor(e.target.value)}
                style={colorInputStyle}
              />
            </div>

            <div>
              <label style={inputLabel}>BOTTOM COLOR</label>
              <input
                type="color"
                value={bottomColor}
                onChange={(e) => setBottomColor(e.target.value)}
                style={colorInputStyle}
              />
            </div>
          </div>

          <button
            onClick={generateMannequin}
            disabled={loading}
            style={{
              ...buttonStyle,
              opacity: loading ? 0.6 : 1,
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "AI 이미지 생성 요청 중..." : "AI 실사형 피팅 이미지 생성하기 →"}
          </button>

          <p style={noticeStyle}>
            OpenAI 결제 및 <b>OPENAI_API_KEY</b> 설정 후 실제 이미지 생성이 작동합니다.
            결제 전에는 결과 페이지에 오류 메시지가 표시될 수 있습니다.
          </p>
        </div>
      </section>
    </main>
  );
}

const pageStyle = {
  minHeight: "100vh",
  background:
    "linear-gradient(rgba(0,0,0,0.86), rgba(0,0,0,0.86)), url('/trends/minimal-black/5.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  color: "white",
  padding: "90px 76px",
};

const sectionStyle = {
  maxWidth: "1280px",
  margin: "0 auto",
  display: "grid",
  gridTemplateColumns: "0.95fr 1.05fr",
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

const infoBoxStyle = {
  border: "1px solid rgba(255,255,255,0.25)",
  padding: "28px",
  backgroundColor: "rgba(255,255,255,0.08)",
  backdropFilter: "blur(14px)",
};

const infoText = {
  color: "#ddd",
  fontSize: "17px",
  marginBottom: "12px",
};

const formCardStyle = {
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

const inputLabel = {
  display: "block",
  color: "#ccc",
  fontSize: "13px",
  letterSpacing: "2px",
  marginBottom: "10px",
  fontWeight: 800,
};

const inputStyle = {
  width: "100%",
  padding: "15px",
  marginBottom: "18px",
  backgroundColor: "white",
  color: "black",
  border: "none",
  outline: "none",
  fontSize: "15px",
};

const colorInputStyle = {
  width: "100%",
  height: "52px",
  padding: "4px",
  marginBottom: "18px",
  backgroundColor: "white",
  border: "none",
};

const previewImageStyle = {
  width: "100%",
  maxHeight: "260px",
  objectFit: "cover" as const,
  objectPosition: "center top",
  marginBottom: "20px",
  border: "1px solid rgba(255,255,255,0.25)",
};

const twoGridStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "16px",
};

const buttonStyle = {
  width: "100%",
  backgroundColor: "white",
  color: "black",
  padding: "18px",
  border: "none",
  fontWeight: 900,
  fontSize: "16px",
  marginTop: "8px",
};

const noticeStyle = {
  color: "#ccc",
  fontSize: "13px",
  lineHeight: "1.7",
  marginTop: "18px",
};