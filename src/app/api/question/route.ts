import { NextResponse } from "next/server";
import { model } from "@/lib/gemini";

export async function GET() {

  const result = await model.generateContent(
    "Generate one frontend interview question for Next.js developer"
  );

  return NextResponse.json({
    question: result.response.text(),
  });
}