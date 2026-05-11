"use client";

import { useState } from "react";

export default function InterviewApp() {

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(false);

  // 1. Generate Question
  const generateQuestion = async () => {

    setLoading(true);

    const res = await fetch("/api/question");
    const data = await res.json();

    setQuestion(data.question);

    setLoading(false);
  };

  // 2. Submit Answer
  const submitAnswer = async () => {

    setLoading(true);

    const res = await fetch("/api/evaluate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, answer }),
    });

    const data = await res.json();

    setFeedback(data.feedback);

    setLoading(false);
  };

  return (
    <div className="bg-slate-900 p-8 rounded-3xl w-full max-w-2xl">

      <h1 className="text-3xl font-bold text-white mb-5">
        AI Interview Prep
      </h1>

      {/* Question */}
      <button
        onClick={generateQuestion}
        className="bg-cyan-500 px-5 py-3 rounded-xl text-white"
      >
        Generate Question
      </button>

      {question && (
        <div className="mt-5 text-white bg-slate-800 p-4 rounded-xl">
          <b>Q:</b> {question}
        </div>
      )}

      {/* Answer */}
      <textarea
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="Type your answer..."
        className="w-full mt-5 p-4 rounded-xl bg-slate-800 text-white"
      />

      <button
        onClick={submitAnswer}
        className="mt-3 bg-green-500 px-5 py-3 rounded-xl text-white"
      >
        Submit Answer
      </button>

      {/* Feedback */}
      {feedback && (
        <div className="mt-5 bg-slate-800 p-4 rounded-xl text-white">
          {feedback}
        </div>
      )}

    </div>
  );
}