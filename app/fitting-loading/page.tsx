"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function FittingLoadingPage() {
  const router = useRouter();
  const [progress, setProgress] = useState(0);
  const [text, setText] = useState("전신 사진을 분석하는 중");

  useEffect(() => {
    const steps = [
      "전신 사진을 분석하는 중",
      "어깨와 허리 비율을 계산하는 중",
      "상체와 하체 비율을 추정하는 중",
      "스타일 이미지를 생성하는 중",
      "실사형 마네킹 결과를 준비하는 중",
    ];

    let stepIndex = 0;

    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        return prev + 4;
      });
    }, 120);

    const textTimer = setInterval(() => {
      stepIndex = (stepIndex + 1) % steps.length;
      setText(steps[stepIndex]);
    }, 700);

    const moveTimer = setTimeout(() => {
      router.push("/fitting-result");
    }, 3200);

    return () => {
      clearInterval(progressTimer);
      clearInterval(textTimer);
      clearTimeout(moveTimer);
    };
  }, [router]);

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(rgba(0,0,0,0.88), rgba(0,0,0,0.88)), url('/trends/tech-wear/5.jpg')",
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
          width: "560px",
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
          FITME AI DRESSING ROOM
        </p>

        <h1
          style={{
            fontFamily: "Georgia",
            fontSize: "58px",
            lineHeight: "1",
            marginBottom: "22px",
          }}
        >
          Generating
        </h1>

        <p
          style={{
            color: "#ddd",
            fontSize: "18px",
            lineHeight: "1.7",
            marginBottom: "32px",
          }}
        >
          {text}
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
          <p>✓ Body Ratio Analysis</p>
          <p>✓ Face Reference Check</p>
          <p>✓ Outfit Style Matching</p>
          <p>✓ AI Mannequin Rendering</p>
        </div>
      </section>
    </main>
  );
}