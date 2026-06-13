import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        {
          error: "GEMINI_API_KEY가 없습니다.",
        },
        {
          status: 500,
        }
      );
    }

    const formData = await req.formData();

    const image = formData.get("image") as File | null;

    if (!image) {
      return NextResponse.json(
        {
          error: "이미지를 업로드해주세요.",
        },
        {
          status: 400,
        }
      );
    }

    const bytes = await image.arrayBuffer();

    const base64 = Buffer.from(bytes).toString("base64");

    const prompt = `
너는 최고의 패션 스타일리스트다.

사진을 분석해서 아래 JSON만 출력해.

{
"score":95,
"grade":"A+",
"style":"Minimal",
"topColor":"Black",
"bottomColor":"Ivory",
"good":"장점",
"bad":"단점",
"recommend":"추천 코디"
}

JSON 외의 문장은 절대 출력하지마.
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
                {
                  text: prompt,
                },
                {
                  inline_data: {
                    mime_type: image.type,
                    data: base64,
                  },
                },
              ],
            },
          ],
        }),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        {
          error:
            result.error?.message ||
            "Gemini API 호출 실패",
        },
        {
          status: 500,
        }
      );
    }

    const text =
      result.candidates?.[0]?.content?.parts?.[0]?.text || "";

    const cleaned = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    try {
      return NextResponse.json(JSON.parse(cleaned));
    } catch {
      return NextResponse.json({
        raw: cleaned,
      });
    }
  } catch (e: any) {
    return NextResponse.json(
      {
        error: e.message,
      },
      {
        status: 500,
      }
    );
  }
}