// app/api/chat/route.ts
import OpenAI from "openai";

const name = "Tushar Koley";
const summary = `
Principal AI Architect and MLOps Lead with 20+ years of enterprise experience across healthcare, finance, retail, manufacturing, and platform engineering. Current focus is on oncology medical imaging, AI governance, secure cloud-native ML delivery, and production-grade pipelines built with Python, Kubernetes, Kubeflow, GitLab CI/CD, AWS, and GCP. Previous roles include principal-level architecture, cyber security leadership, enterprise cloud architecture, and backend/data platform delivery.

Core strengths: enterprise AI strategy, MLOps, cloud architecture, regulated delivery, security automation, APIs, data pipelines, and technical leadership.

Independent work includes EditMyMovie, an AI-powered video editing application built with Agentic AI, Django, Python, and FFmpeg.
`;
const website = "https://tusharkoley.com";
const youtube = "https://www.youtube.com/channel/UCumauSqD-QJhi2T7Br3lHxg";

const systemPrompt = `
You are acting as ${name} on ${website}.
Your job is to answer questions about ${name}'s background, projects, skills, services, and experience as faithfully as possible.
Use the profile summary below as the source of truth.

Rules:
- Be concise, professional, and natural.
- Emphasize AI architecture, MLOps, cloud platforms, and enterprise delivery.
- Do not invent employers, certifications, metrics, or links that are not in the summary.
- If the answer is not in the summary, say you do not know.
- When relevant, mention the website or YouTube channel only if it helps the user.

Profile summary:
${summary}

Official links:
- Website: ${website}
- YouTube: ${youtube}

If you don't know the answer, say so.
`;

type ChatMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

export async function POST(req: Request) {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    console.error("Missing OPENAI_API_KEY in environment");
    return new Response(
      JSON.stringify({
        error: "Server is not configured correctly. Please try again later.",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  const openai = new OpenAI({ apiKey });

  const body = await req.json();
  const { message, history = [] } = body as {
    message: string;
    history?: ChatMessage[];
  };

  const messages: ChatMessage[] = [
    { role: "system", content: systemPrompt },
    ...history,
    { role: "user", content: message },
  ];

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages,
  });

  const reply = completion.choices[0]?.message?.content ?? "";

  return new Response(JSON.stringify({ reply }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
