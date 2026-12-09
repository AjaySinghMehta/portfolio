import { profile, projects } from "./content";
import type { Project } from "./project-model";

export type ChatMessage = {
  id: number;
  role: "user" | "assistant";
  text: string;
  sources?: { label: string; href: string }[];
  action?: "contact";
};
export type ChatReply = Pick<ChatMessage, "text" | "sources" | "action">;
export const suggestedQuestions = [
  "What does Ajay build?",
  "Tell me about his voice AI work",
  "Where is he based?",
  "Leave Ajay a message",
];

// Frontend-only adapter. Replace this function with your server request when the RAG backend is ready.
// Return plain text + validated source URLs. Never put a provider API key in this client bundle.
export async function getPortfolioReply(
  messages: ChatMessage[],
  signal?: AbortSignal,
  catalog: Project[] = projects,
): Promise<ChatReply> {
  signal?.throwIfAborted();
  const question = (
    messages.filter((m) => m.role === "user").slice(-1)[0]?.text ?? ""
  ).toLowerCase();
  const about = [{ label: "About & experience", href: "#about" }];
  if (
    /\b(email|contact|message|hire|hiring|reach|collaborat\w*)\b/.test(question)
  )
    return {
      text: `You can reach Ajay at ${profile.email}. I can help prepare a message with your name, email, and what you have in mind. This preview opens a draft in your email app; it doesn't send anything automatically.`,
      action: "contact",
      sources: [{ label: "Contact Ajay", href: "#contact" }],
    };
  if (/\b(resume|cv|download)\b/.test(question))
    return {
      text: "Here’s Ajay’s AI Engineer resume. It covers conversational AI, real-time voice systems, LLM infrastructure, and his experience at Anuvadini AI and Voxiflow.",
      sources: [
        {
          label: "Download resume · DOCX",
          href: "/resume/Ajay_Singh_Mehta_AI_Engineer.docx",
        },
      ],
    };
  if (/\b(education|college|degree|studied|university)\b/.test(question))
    return {
      text: "Ajay holds a B.Tech in Computer Science and Engineering from BTKIT (KEC), 2019–2023.",
      sources: about,
    };
  if (
    /\b(experience|career|company|companies|voxiflow|job|worked)\b/.test(
      question,
    ) ||
    /where.*work/.test(question)
  )
    return {
      text: "Ajay is a Software Development Engineer, AI/ML at Anuvadini AI (April 2026–present), working on multilingual IVR, streaming voice pipelines, and model serving. Previously, he was a Software Developer at Voxiflow (February 2025–March 2026), contributing to voice agents, prompts, provider selection, and TTS fallbacks.",
      sources: about,
    };
  const named = catalog.find(
    (p) =>
      question.includes(p.name.toLowerCase()) ||
      (p.id.length > 2 && question.split(/\W+/).includes(p.id)),
  );
  const topic = /\b(call\s?connect)\b/.test(question)
    ? "callconnect"
    : /\b(callgw|gateway|azure\s+vm\w*)\b/.test(question)
      ? "callgw"
      : /\b(vllm|qwen\w*|hosted|hosting|inference)\b/.test(question)
        ? "llm"
        : /\b(rag|retriev\w*|knowledge|agentic)\b/.test(question)
          ? "retrieval"
          : /\b(translat\w*|livekit|languages)\b/.test(question)
            ? "translation"
            : /\b(stock\w*|analytics|market)\b/.test(question)
              ? "stocks"
              : /\b(android|hyped|picture-in-picture)\b/.test(question)
                ? "hyped"
                : /\b(realtime|speech-to-speech)\b/.test(question)
                  ? "realtime"
                  : /\b(voice|ivr|speech|barge|anuvadini)\b/.test(question)
                    ? "voice"
                    : "";
  // Product aliases outrank generic words such as "translation" in the question.
  const selected =
    (["callconnect", "callgw"].includes(topic)
      ? catalog.find((p) => p.id === topic)
      : named) || catalog.find((p) => p.id === topic);
  if (selected)
    return {
      text: `${selected.name}\n\n${selected.contribution}\n\n${selected.tradeoff}\n\nStatus: ${selected.status}.`,
      sources: [{ label: selected.name, href: `#project-${selected.id}` }],
    };
  if (/\b(stack|skills|tools|python|technolog\w*)\b/.test(question))
    return {
      text: "His main toolkit includes Python, Go, Kotlin, Jetpack Compose, FastAPI, asyncio, WebSockets, Azure Speech, LiveKit, WebRTC, vLLM, Docker, Azure VMs and GPU infrastructure, PostgreSQL, and MongoDB. RAG and embeddings are part of his ongoing knowledge-layer work.",
      sources: [{ label: "Engineering toolkit", href: "#toolkit" }],
    };
  if (/\b(where|based|city|from|live|location)\b/.test(question))
    return {
      text: "Ajay is based in Delhi, India. His portfolio does not specify a hometown, so I won’t guess that.",
      sources: about,
    };
  if (/\b(github|code|repo\w*)\b/.test(question))
    return {
      text: "You can explore Ajay’s public work on GitHub. Some professional projects are private, so the portfolio case studies explain his contribution without exposing their source.",
      sources: [{ label: "AjaySinghMehta on GitHub", href: profile.github }],
    };
  if (
    /\b(hi|hello|hey|thanks|thank)\b/.test(question) &&
    question.split(/\s+/).length < 7
  )
    return {
      text: "Hey! I’m Pip, Ajay’s portfolio companion. Try asking about his projects, experience, skills, or where he’s based. I’m a local preview for now—general conversation will come with the LLM backend.",
    };
  if (/\b(who|about|build\w*|profile|does|projects|yourself)\b/.test(question))
    return {
      text: "Ajay Singh Mehta is an AI engineer based in Delhi. His work includes live IVR with a self-hosted LLM, realtime translation in Anuvadini Connect, and Android calling, PiP, and translation in Hyped. The RAG knowledge layer remains in progress.",
      sources: [...about, { label: "Selected projects", href: "#work" }],
    };
  return {
    text: "I don’t have a grounded answer to that in this frontend preview. I can show Ajay’s experience, voice AI projects, translation work, skills, education, or contact details. Open-ended conversation and follow-up reasoning will arrive when you connect the LLM/RAG backend.",
  };
}

export function createContactDraft(
  name: string,
  email: string,
  message: string,
): string {
  const body = `Hi Ajay,\n\n${message}\n\nFrom: ${name}\nReply to: ${email}`;
  return `mailto:${profile.email}?subject=${encodeURIComponent("Portfolio enquiry from " + name)}&body=${encodeURIComponent(body)}`;
}
