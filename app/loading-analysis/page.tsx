"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function LoadingAnalysisContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const mode = searchParams.get("mode") || "outfit";

  const [progress, setProgress] = useState(0);
  const [stepText, setStepText] = useState("이미지 데이터를 불러오는 중");

  useEffect(() => {
    const outfitSteps = [
      "전체 실루엣을 분석하는 중",
      "상의와 하의 색상을 인식하는 중",
      "핏과 비율을 계산하는 중",
      "코디 피드백을 생성하는 중",
    ];

    const colorSteps = [
      "피부 톤을 분석하는 중",
      "웜톤 / 쿨톤 경향을 확인하는 중",
      "어울리는 컬러 팔레트를 생성하는 중",
      "스타일링 팁을 정리하는 중",
    ];

    const steps = mode === "color" ? colorSteps : outfitSteps;

    let currentStep = 0;

    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          return 100;
        }

        return prev + 4;
      });
    }, 100);

    const textTimer = setInterval(() => {
      currentStep = (currentStep + 1) % steps.length;
      setStepText(steps[currentStep]);
    }, 700);

    const moveTimer = setTimeout(() => {
      if (mode === "color") {
        router.push("/personal-result");
      } else {
        router.push("/evaluation");
      }
    }, 2800);

    return () => {
      clearInterval(progressTimer);
      clearInterval(textTimer);
      clearTimeout(moveTimer);
    };
  }, [mode, router]);

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(rgba(0,0,0,0.86), rgba(0,0,0,0.86)), url('/trends/minimal-black/5.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "70px",
      }}
    >
      <section
        style={{
          width: "540px",
          backgroundColor: "rgba(255,255,255,0.1)",
          border: "1px solid rgba(255,255,255,0.25)",
          backdropFilter: "blur(18px)",
          padding: "48px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            letterSpacing: "4px",
            color: "#ccc",
            fontSize: "13px",
            marginBottom: "20px",
          }}
        >
          FITME AI SYSTEM
        </p>

        <h1
          style={{
            fontFamily: "Georgia",
            fontSize: "58px",
            lineHeight: "1",
            marginBottom: "22px",
          }}
        >
          Analyzing
        </h1>

        <p
          style={{
            color: "#ddd",
            fontSize: "18px",
            lineHeight: "1.7",
            marginBottom: "32px",
          }}
        >
          {stepText}
        </p>

        <div
          style={{
            width: "100%",
            height: "12px",
            backgroundColor: "rgba(255,255,255,0.18)",
            marginBottom: "16px",
          }}
        >
          <div
            style={{
              width: `${progress}%`,
              height: "12px",
              backgroundColor: "white",
              transition: "width 0.2s",
            }}
          />
        </div>

        <p
          style={{
            fontSize: "20px",
            fontWeight: 900,
            marginBottom: "34px",
          }}
        >
          {progress}% 완료
        </p>

        <div
          style={{
            display: "grid",
            gap: "12px",
            textAlign: "left",
            color: "#ddd",
            fontSize: "15px",
          }}
        >
          <p>✓ 이미지 데이터 분석</p>
          <p>✓ 컬러 정보 추출</p>
          <p>✓ 스타일 매칭 계산</p>
          <p>✓ AI 리포트 생성</p>
        </div>
      </section>
    </main>
  );
}

export default function LoadingAnalysisPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LoadingAnalysisContent />
    </Suspense>
  );
}