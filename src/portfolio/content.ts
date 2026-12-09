import type { Project } from "./project-model";
export const profile = {
  name: "Ajay Singh Mehta",
  email: "ajay.mehta332005@gmail.com",
  github: "https://github.com/AjaySinghMehta",
  linkedin: "https://www.linkedin.com/in/ajay-singh-mehta/",
};
export const projects: Project[] = [
  {
    id: "voice",
    role: "Voice orchestration & integration",
    title: "A voice interface to opportunity.",
    name: "Conversational AI & IVR",
    category: "Voice AI",
    status: "Professional work",
    description:
      "Multilingual phone conversations that help callers navigate internship registration and job discovery.",
    tags: ["Python", "FastAPI", "Azure Speech", "WebSockets"],
    challenge:
      "Turn a natural phone conversation into reliable, structured workflows without losing context when a caller pauses or interrupts.",
    contribution:
      "Built the asynchronous STT–LLM–TTS runtime, conversation state, streamed responses, barge-in, and API/database integrations. Hosted the LLM used by the IVR and integrated its inference into the conversational workflow.",
    tradeoff:
      "LLMs interpret intent; deterministic flows validate fields and control registration steps. Uncertain routes ask for clarification before advancing.",
    outcome:
      "Backend runtime supporting live caller workflows in the AICTE internship ecosystem. This case study focuses on my voice orchestration and integration work.",
  },
  {
    id: "llm",
    name: "Hosted LLM · IVR inference",
    title: "The model behind the conversation.",
    category: "Agent systems",
    status: "Professional work",
    role: "Model hosting & IVR integration",
    description:
      "Self-hosted LLM inference serving the live IVR workflow, connecting model deployment to real conversational systems.",
    tags: ["vLLM", "Azure VMs", "Azure GPU", "Docker", "Qwen3"],
    challenge:
      "Make a hosted language model available to the IVR runtime while keeping model serving separate from call orchestration.",
    contribution:
      "Hosted the LLM used by the IVR on Azure VM infrastructure and connected inference to its conversational runtime. Worked with GPU-backed serving, deployment configuration, and service connectivity. The inspected IVR configuration includes vLLM and Qwen3-14B-AWQ; model selection is specific to each deployment.",
    tradeoff:
      "Self-hosting provides deployment control while adding responsibility for GPU capacity, model configuration, and service availability. No latency or throughput benchmark is claimed here.",
    outcome:
      "The hosted model is used by the live IVR system. This case study covers hosting and integration, not training a foundation model from scratch.",
  },
  {
    id: "translation",
    role: "Participant-aware audio routing",
    title: "Different languages. One conversation.",
    name: "Anuvadini Connect · translation",
    category: "Voice AI",
    status: "Professional work",
    description:
      "Live speech translation in Anuvadini Connect, routing translated audio between participants while they speak different languages.",
    demoUrl: "https://anuvadinimeet.aicte-india.org/",
    tags: ["LiveKit", "WebRTC", "Azure TTS", "asyncio"],
    challenge:
      "Route translated speech to the right listener while keeping participant audio isolated and managing delayed speech segments.",
    contribution:
      "Built a custom FastAPI worker with explicit track subscriptions, per-listener permissions, streaming recognition, LLM translation, and synthesized audio playback.",
    tradeoff:
      "The low-level RTC SDK gives explicit control over routing and session lifecycle, with more orchestration to own. Stale segments are dropped rather than played late.",
    outcome:
      "Live in Anuvadini Connect. My contribution is the realtime translation and audio-routing work within the product, not ownership of the entire meeting platform.",
  },
  {
    id: "callconnect",
    name: "Call Connect · translated calling",
    title: "Your voice. Their language.",
    category: "Voice AI",
    status: "Prototype",
    role: "Android app & translation integration",
    description:
      "A native Android calling app with separate speaking and listening languages, translated audio, and a dedicated realtime translation worker.",
    tags: [
      "Kotlin",
      "Jetpack Compose",
      "LiveKit",
      "FastAPI",
      "Azure Speech",
      "Hosted LLM",
    ],
    challenge:
      "Keep a one-to-one call alive across Android lifecycle changes while delivering each participant's translated speech to the correct listener.",
    contribution:
      "Built the native Kotlin/Compose calling client and integrated authenticated calling, LiveKit audio, background call lifecycle, and translation controls. The independent worker uses Azure for STT/TTS and a hosted LLM for translation, with recipient-specific audio tracks and a fallback to original speech when translation is unavailable.",
    tradeoff:
      "Calling and translation run as separate services. Continuous audio ingestion produces completed translated phrases; streamed LLM tokens do not mean word-by-word speech playback.",
    outcome:
      "Implemented Android demo and backend/worker integration in the local Call Connect project. This is distinct from Anuvadini Connect's meeting product; a complete production rollout and end-to-end device performance are not claimed.",
  },
  {
    id: "callgw",
    name: "CallGW · calling infrastructure",
    title: "Make the connection work.",
    category: "Voice AI",
    status: "Professional work",
    role: "Go gateway & Azure VM integration",
    description:
      "Calling gateway and translation-worker integration for Hyped, with hands-on deployment and connectivity work across Azure virtual machines.",
    tags: ["Go", "Azure VMs", "WebSockets", "Apache", "Linux", "LiveKit"],
    challenge:
      "Connect the calling gateway to an independently deployed translation worker while keeping authentication and private service routing explicit.",
    contribution:
      "Worked on the Go calling gateway and its translation-worker integration, alongside Azure VM deployment, Linux service configuration, reverse-proxy routing, and authenticated service-to-service connectivity checks.",
    tradeoff:
      "Provider health, network reachability, and authenticated API access are different checks. A passing health endpoint alone does not prove that both participants hear translated audio in a real call.",
    outcome:
      "The recorded VM checks confirmed worker reachability and gateway authentication. The latest handoff still required a real translated-call validation after the gateway configuration switch; no end-to-end rollout success is inferred from those checks.",
  },
  {
    id: "retrieval",
    role: "Knowledge & retrieval engineering",
    title: "Give the conversation context.",
    name: "IVR knowledge layer",
    category: "Agent systems",
    status: "In progress",
    description:
      "Retrieval for organizational and internship knowledge, designed to support grounded conversational responses.",
    tags: ["RAG", "Embeddings", "Vector search", "LLM integration"],
    challenge:
      "Large static prompts make organizational knowledge difficult to maintain and consume context needed for the conversation itself.",
    contribution:
      "Implementing embeddings and vector retrieval as a knowledge layer for the existing IVR workflow.",
    tradeoff:
      "Retrieval adds relevance and freshness concerns. The next evaluation focus is answer grounding and behavior when retrieved context is insufficient.",
    outcome:
      "Active development. Retrieval evaluation and production integration are the next milestones.",
  },
  {
    id: "realtime",
    name: "Realtime speech-to-speech",
    title: "A shorter path from voice to voice.",
    category: "Voice AI",
    status: "Prototype",
    role: "Voice backend engineering",
    description:
      "A telephony bridge that streams audio directly to realtime speech models, with interchangeable model and calling providers.",
    tags: ["FastAPI", "OpenAI Realtime", "Azure VoiceLive", "WebSockets"],
    challenge:
      "Keep a phone call responsive while translating telephony audio events into model events and back again.",
    contribution:
      "Implemented a call-session orchestrator with asynchronous receive loops, provider adapters, audio forwarding, transcript events, and buffer clearing when the caller interrupts.",
    tradeoff:
      "Direct speech models simplify the audio path. Explicit provider boundaries keep model choice separate from telephony framing and codec handling.",
    outcome:
      "Implemented backend prototype in the local repository. Dashboard, authentication, multi-tenancy, and production evaluation are separate future work.",
  },
  {
    id: "hyped",
    name: "Hyped · calling, PiP & translation",
    title: "Keep the call going.",
    category: "Product engineering",
    status: "Professional work",
    role: "Android calling & translation contributor",
    description:
      "Android calling, floating Picture-in-Picture call windows, and realtime translation within the live Hyped messenger.",
    demoUrl: "https://hyped.aicte-india.org/",
    tags: ["Android", "WebRTC", "Picture-in-Picture", "Realtime translation"],
    challenge:
      "A call must remain understandable and reachable as a user moves between the app, background, and other screens.",
    contribution:
      "Implemented Android calling improvements and floating Picture-in-Picture call windows, contributed to FCM incoming-call and lifecycle handling, and worked on realtime translation in Hyped. The PiP behavior is comparable to familiar floating call windows; this is work on Hyped, not on WhatsApp.",
    tradeoff:
      "Call UI and lifecycle state need to stay aligned across foreground, background, and incoming notification paths.",
    outcome:
      "Calling, PiP, and realtime translation work in the live Hyped application. This is a contribution to an existing product, not ownership of the complete messenger.",
  },
  {
    id: "stocks",
    name: "Stock analytics workspace",
    title: "From market data to an explorable view.",
    category: "Data & analytics",
    status: "Personal project",
    role: "Data pipeline & dashboard",
    description:
      "A Streamlit workspace for exploring stock history across tickers, backed by an extraction pipeline and multiple data sources.",
    tags: ["Python", "pandas", "SQL Server", "Streamlit", "Plotly"],
    challenge:
      "Make market data useful in one interactive workspace even when a live source is unavailable.",
    contribution:
      "Built data extraction and normalization with yfinance and pandas, a SQL Server loading path, and a multi-ticker Streamlit interface with SQL, live-fetch, and CSV fallback sources.",
    tradeoff:
      "CSV fallbacks improve availability, but their freshness must remain visible. Historical exploration is different from validated predictive performance.",
    outcome:
      "Implemented app and ETL code, with commits under my name and a workflow for updating CSVs. No forecasting accuracy or investment performance is claimed.",
  },
  {
    id: "ev",
    name: "EV adoption exploration",
    title: "Make an adoption trend understandable.",
    category: "Data & analytics",
    status: "Personal project",
    role: "Exploratory analysis",
    description:
      "A notebook exploring electric vehicle registrations, geographic concentration, vehicle types, and a growth-curve scenario.",
    tags: ["pandas", "Seaborn", "Matplotlib", "SciPy"],
    challenge:
      "Separate the visible patterns in registration data from the assumptions behind a future growth estimate.",
    contribution:
      "Explored adoption by year, county and city, compared electric vehicle types, and fitted an exponential growth curve using SciPy for an illustrative projection.",
    tradeoff:
      "A fitted curve describes an assumption about growth. It is not a validated market forecast, especially without holdout evaluation or uncertainty estimates.",
    outcome:
      "Local analysis notebook with charts and projection code. Further work would document the dataset version and test the projection against held-out years.",
  },
  {
    id: "heyo",
    name: "Heyo · private circles",
    title: "A foundation for smaller communities.",
    category: "Product engineering",
    status: "In progress",
    role: "Full-stack product development",
    description:
      "A web, mobile, and backend workspace for private communities, with authentication and circle-domain modules under development.",
    tags: ["Next.js", "Expo", "Express", "Prisma", "TypeScript"],
    challenge:
      "Share domain concepts across web and mobile while keeping access and community boundaries explicit in the backend.",
    contribution:
      "Developing a monorepo with separate web, mobile, and Express apps. The local backend contains Prisma models, password hashing and JWT authentication, circle permissions, and invitation modules.",
    tradeoff:
      "Shared types help keep clients aligned, while domain modules keep permissions and transport concerns separate. UI delivery is still phased.",
    outcome:
      "Local implementation in progress; the web page is a foundation screen. End-to-end community flows and deployment have not been verified.",
  },
];
export const stages = [
  {
    name: "Listen",
    label: "Audio → transcript",
    text: "Streaming audio enters over WebSocket. Speech recognition turns it into text while voice activity detection helps assemble a complete turn.",
    log: "“I’m looking for an internship.”",
  },
  {
    name: "Reason",
    label: "Intent + conversation state",
    text: "The controller interprets intent and extracts structured fields. Conversation history and the active flow determine what can happen next.",
    log: "intent: internship_search · next: ask_location",
  },
  {
    name: "Act",
    label: "Validated tools & workflows",
    text: "Deterministic flows validate inputs and call the relevant APIs. An uncertain route asks for clarification instead of advancing the workflow.",
    log: "location missing · clarification required",
  },
  {
    name: "Respond",
    label: "Text → streaming speech",
    text: "The response is synthesized and streamed to the caller. A new speech event can cancel generation and clear queued audio for barge-in.",
    log: "“Which city would you like to work in?”",
  },
];
