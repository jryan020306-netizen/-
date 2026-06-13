import Link from "next/link";

export default function BodyTypePage() {
  const bodyTypes = [
    {
      number: "01",
      title: "마른형",
      desc: "볼륨감 있는 레이어드 스타일 추천",
      link: "/input?type=thin",
    },
    {
      number: "02",
      title: "보통형",
      desc: "깔끔한 미니멀룩과 데일리룩 추천",
      link: "/input?type=normal",
    },
    {
      number: "03",
      title: "근육형",
      desc: "상체 라인을 살리는 핏 추천",
      link: "/input?type=muscle",
    },
    {
      number: "04",
      title: "비만형",
      desc: "체형을 자연스럽게 보완하는 오버핏 추천",
      link: "/input?type=plus",
    },
  ];

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(rgba(0,0,0,0.75), rgba(0,0,0,0.75)), url('/trends/tech-wear/2.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1300px",
        }}
      >
        <p
          style={{
            color: "#d8d8d8",
            letterSpacing: "4px",
            fontSize: "14px",
            marginBottom: "20px",
          }}
        >
          FITME AI BODY ANALYSIS
        </p>

        <h1
          style={{
            color: "white",
            fontSize: "72px",
            fontFamily: "Georgia",
            marginBottom: "20px",
          }}
        >
          Select Your
          <br />
          Body Type
        </h1>

        <p
          style={{
            color: "#d0d0d0",
            fontSize: "20px",
            lineHeight: "1.8",
            marginBottom: "50px",
          }}
        >
          체형을 선택하면 AI가 가장 잘 어울리는
          <br />
          스타일과 코디를 추천합니다.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: "25px",
          }}
        >
          {bodyTypes.map((item) => (
            <Link
              key={item.number}
              href={item.link}
              style={{
                textDecoration: "none",
              }}
            >
              <div
                style={{
                  background: "rgba(255,255,255,0.08)",
                  backdropFilter: "blur(15px)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  padding: "35px",
                  height: "320px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transition: "0.3s",
                  cursor: "pointer",
                }}
              >
                <div>
                  <div
                    style={{
                      color: "#8c8c8c",
                      fontSize: "46px",
                      fontFamily: "Georgia",
                      marginBottom: "20px",
                    }}
                  >
                    {item.number}
                  </div>

                  <h2
                    style={{
                      color: "white",
                      fontSize: "34px",
                      marginBottom: "15px",
                    }}
                  >
                    {item.title}
                  </h2>

                  <p
                    style={{
                      color: "#d8d8d8",
                      lineHeight: "1.7",
                    }}
                  >
                    {item.desc}
                  </p>
                </div>

                <div
                  style={{
                    color: "white",
                    fontWeight: "bold",
                    letterSpacing: "1px",
                  }}
                >
                  AI ANALYSIS →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}