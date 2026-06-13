export async function POST(req: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return Response.json({
        error: "GEMINI_API_KEY가 설정되지 않았습니다.",
      });
    }

    const formData = await req.formData();
    const image = formData.get("image") as File | null;

    if (!image) {
      return Response.json({
        error: "이미지를 선택해주세요.",
      });
    }

    const bytes = await image.arrayBuffer();
    const base64 = Buffer.from(bytes).toString("base64");

    const prompt = `
너는 퍼스널 컬러 컨설턴트 AI야.

업로드된 사람의 얼굴 또는 상반신 사진을 보고 퍼스널 컬러를 진단해줘.
반드시 JSON 형식으로만 답해.
마크다운, 코드블록, 설명문은 넣지 마.

{
  "season": "봄 웜톤 / 여름 쿨톤 / 가을 웜톤 / 겨울 쿨톤 중 하나",
  "confidence": 85,
  "skinTone": "피부 톤 분석",
  "bestColors": "잘 어울리는 색상 4개",
  "avoidColors": "피하면 좋은 색상 3개",
  "fashionTip": "옷 코디 팁",
  "makeupTip": "메이크업 또는 헤어 컬러 팁",
  "summary": "종합 진단 한 문장"
}

confidence는 60~100 사이 숫자.
`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: prompt },
                {
                  inline_data: {
                    mime_type: image.type || "image/jpeg",
                    data: base64,
                  },
                },
              ],
            },
          ],
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return Response.json({
        error: data.error?.message || "Gemini API 오류가 발생했습니다.",
      });
    }

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";

    const cleanText = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    try {
      return Response.json(JSON.parse(cleanText));
    } catch {
      return Response.json({
        season: "분석 실패",
        confidence: 60,
        skinTone: "AI 응답을 JSON으로 변환하지 못했습니다.",
        bestColors: "다시 시도해주세요.",
        avoidColors: "다시 시도해주세요.",
        fashionTip: cleanText,
        makeupTip: "다시 시도해주세요.",
        summary: "분석 결과를 불러오지 못했습니다.",
      });
    }
  } catch (error: any) {
    return Response.json({
      error: error.message || "퍼스널 컬러 분석 중 오류가 발생했습니다.",
    });
  }
}