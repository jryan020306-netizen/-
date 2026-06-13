import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return NextResponse.json({
        error: "OPENAI_API_KEY가 설정되지 않았습니다.",
      });
    }

    const formData = await req.formData();

    const height = formData.get("height") as string;
    const weight = formData.get("weight") as string;
    const bodyType = formData.get("bodyType") as string;
    const style = formData.get("style") as string;
    const topColor = formData.get("topColor") as string;
    const bottomColor = formData.get("bottomColor") as string;

    const prompt = `
Create a PHOTOREALISTIC full-body MALE fashion model.

IMPORTANT RULES:
- The generated person MUST be MALE.
- NEVER generate a female.
- Korean male fashion model.
- Age 20-30.
- Masculine face.
- Masculine hairstyle.
- Masculine body proportions.
- No makeup.
- No skirt.
- No dress.
- No high heels.
- Not cartoon.
- Not illustration.

Body data:
Height: ${height}cm
Weight: ${weight}kg
Body type: ${bodyType}

Outfit:
Style: ${style}
Top color: ${topColor}
Bottom color: ${bottomColor}

Image style:
- Full body from head to shoes
- Front-facing standing pose
- Clean studio background
- Natural lighting
- Premium Korean men's fashion catalog
- Ultra realistic
`;

    const response = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-image-1",
        prompt,
        size: "1024x1024",
      }),
    });

    const text = await response.text();

    let data;
    try {
      data = JSON.parse(text);
    } catch {
      return NextResponse.json({
        error: "OpenAI 응답을 JSON으로 읽지 못했습니다. API 키 또는 결제 상태를 확인해주세요.",
      });
    }

    if (!response.ok) {
      return NextResponse.json({
        error: data.error?.message || "OpenAI 이미지 생성 오류",
      });
    }

    const imageBase64 = data.data?.[0]?.b64_json;

    if (!imageBase64) {
      return NextResponse.json({
        error: "생성된 이미지가 없습니다.",
      });
    }

    return NextResponse.json({
      image: `data:image/png;base64,${imageBase64}`,
    });
  } catch (e: any) {
    return NextResponse.json({
      error: e.message || "서버 오류가 발생했습니다.",
    });
  }
}