import { NextResponse } from "next/server";
import { model } from "@/lib/gemini";

export async function POST(req: Request) {

  const { question, answer } = await req.json();

  const prompt = `
You are an interviewer.

Question: ${question}
Answer: ${answer}

Give:
1. Feedback
2. Score out of 10
3. Improvement tips
`;

  const result = await model.generateContent(prompt);

  return NextResponse.json({
    feedback: result.response.text(),
  });
}