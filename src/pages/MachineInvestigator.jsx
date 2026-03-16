import { useEffect, useRef, useState } from "react";

const CASE_NAME = "Operation Nightfall";
const CASE_SUBTITLE = "Forensic Case Assistant Prototype";

const SUGGESTED_QUESTIONS = [
  "What happened in this case?",
  "Who is the main suspect?",
  "What evidence links the suspect?",
  "What is the timeline?",
  "What device evidence was recovered?",
];

const FALLBACK_MESSAGE =
  "I haven't been trained on this yet. Please upload relevant sources or speak to my creator.";

const RESPONSES = {
  summary: {
    answer:
      "Operation Nightfall involved a coordinated digital fraud scheme targeting financial institutions across three regions. The suspect used encrypted communications and burner devices to orchestrate the operation over a 14-month period, resulting in an estimated £2.3M in fraudulent transactions.",
    evidence: ["Device Extraction", "Communications Log", "Timeline Notes"],
    confidence: "High",
  },
  suspect: {
    answer:
      "The main suspect is Marcus Hale, age 34, a former IT contractor with prior access to internal banking systems. Hale was identified through device forensics and corroborated by CCTV footage near key transaction points.",
    evidence: ["Device Extraction", "CCTV Footage", "Location Correlation"],
    confidence: "High",
  },
  evidence: {
    answer:
      "Multiple evidence sources link Hale to the operation: encrypted messages recovered from a seized mobile device reference specific transaction codes; CCTV places him at two ATM locations during withdrawal windows; and location data from his vehicle's GPS correlates with fraud hotspots.",
    evidence: [
      "Device Extraction",
      "CCTV Footage",
      "Communications Log",
      "Location Correlation",
    ],
    confidence: "High",
  },
  timeline: {
    answer:
      "The operation spanned from January 2023 to March 2024. Initial reconnaissance began in Q1 2023, test transactions occurred in Q2, the main fraud wave ran from September 2023 to January 2024, and the suspect was apprehended in March 2024 following a device seizure.",
    evidence: ["Timeline Notes", "Communications Log", "Device Extraction"],
    confidence: "Medium",
  },
  device: {
    answer:
      "Three devices were recovered: one Samsung Galaxy S21 as the primary communications device, one HP laptop containing transaction spreadsheets and VPN logs, and one USB drive with encrypted wallet files. All devices were forensically imaged and analysed.",
    evidence: ["Device Extraction", "Communications Log"],
    confidence: "High",
  },
};

const GREETINGS = [
  "hello",
  "hi",
  "hey",
  "hiya",
  "howdy",
  "yo",
  "sup",
  "good morning",
  "good afternoon",
  "good evening",
];

function getResponse(query) {
  const q = query.toLowerCase().trim();

  if (GREETINGS.some((g) => q === g || q === `${g}!` || q === `${g}.`)) {
    return {
      type: "greeting",
      text: `Hello! I'm your forensic case assistant for ${CASE_NAME}. Ask me anything about the case.`,
    };
  }

  if (
    q.includes("what happened") ||
    q.includes("case summary") ||
    q.includes("summary") ||
    q.includes("overview")
  ) {
    return { type: "case", data: RESPONSES.summary };
  }

  if (q.includes("suspect") || q.includes("who")) {
    return { type: "case", data: RESPONSES.suspect };
  }

  if (q.includes("evidence") && (q.includes("link") || q.includes("connect"))) {
    return { type: "case", data: RESPONSES.evidence };
  }

  if (q.includes("timeline") || q.includes("when") || q.includes("time")) {
    return { type: "case", data: RESPONSES.timeline };
  }

  if (
    q.includes("device") ||
    q.includes("phone") ||
    q.includes("laptop") ||
    q.includes("recovered")
  ) {
    return { type: "case", data: RESPONSES.device };
  }

  if (q.includes("evidence")) {
    return { type: "case", data: RESPONSES.evidence };
  }

  return { type: "fallback", text: FALLBACK_MESSAGE };
}

function UserMessage({ text }) {
  return (
    <div className="flex justify-end px-4">
      <div className="max-w-[85%] rounded-2xl rounded-br-md bg-[#16a085] px-4 py-2.5 text-sm font-medium text-white shadow-md">
        {text}
      </div>
    </div>
  );
}

function AssistantTextMessage({ text, isFallback = false }) {
  return (
    <div className="px-4">
      <div
        className={`max-w-[85%] rounded-2xl rounded-bl-md px-4 py-2.5 text-sm shadow-md ${
          isFallback
            ? "bg-red-50 text-red-900 dark:bg-red-950/40 dark:text-red-200"
            : "bg-white/80 text-gray-900 dark:bg-[#1a1a1a] dark:text-gray-100"
        }`}
      >
        {text}
      </div>
    </div>
  );
}

function AssistantCaseMessage({ data }) {
  const confidenceStyles = {
    High: "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300",
    Medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300",
    Low: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300",
  };

  return (
    <div className="px-4">
      <div className="rounded-2xl bg-white/80 dark:bg-[#1a1a1a] p-4 shadow-md ring-1 ring-gray-200 dark:ring-gray-800 relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <div className="absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[shimmer_1.4s_ease]"></div>
        </div>

        <p className="relative text-sm leading-relaxed text-gray-900 dark:text-gray-100">
          {data.answer}
        </p>

        <div className="relative mt-3 flex flex-wrap gap-2">
          {data.evidence.map((item) => (
            <span
              key={item}
              className="rounded-full bg-gray-100 dark:bg-gray-800 px-2.5 py-1 text-xs font-medium text-gray-700 dark:text-gray-200"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="relative mt-3">
          <span
            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${confidenceStyles[data.confidence]}`}
          >
            {data.confidence} Confidence
          </span>
        </div>
      </div>
    </div>
  );
}

export default function MachineInvestigator() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  const handleSend = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const result = getResponse(trimmed);

    let assistantMessage;
    if (result.type === "greeting") {
      assistantMessage = {
        role: "assistant",
        type: "greeting",
        text: result.text,
      };
    } else if (result.type === "case") {
      assistantMessage = {
        role: "assistant",
        type: "case",
        data: result.data,
      };
    } else {
      assistantMessage = {
        role: "assistant",
        type: "fallback",
        text: result.text,
      };
    }

    setMessages((prev) => [
      ...prev,
      { role: "user", text: trimmed },
      assistantMessage,
    ]);

    setInput("");
  };

  return (
    <main className="min-h-screen bg-[#efeee8] dark:bg-[#121212] text-black dark:text-white">
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
      `}</style>

      <div className="mx-auto flex h-screen max-w-lg flex-col">
        <header className="px-4 pt-6 pb-4 text-center border-b border-gray-300 dark:border-gray-800 bg-[#efeee8]/85 dark:bg-[#121212]/85 backdrop-blur">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#16a085]/10 text-[#16a085] text-xl font-bold">
            MI
          </div>
          <h1 className="text-xl font-bold tracking-tight">{CASE_NAME}</h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{CASE_SUBTITLE}</p>
        </header>

        <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-3 py-4">
          {messages.length === 0 && (
            <div className="flex h-full items-center justify-center px-8">
              <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                Ask a question about{" "}
                <span className="font-semibold text-[#16a085]">{CASE_NAME}</span> to get
                started.
              </p>
            </div>
          )}

          {messages.map((msg, index) => {
            if (msg.role === "user") {
              return <UserMessage key={index} text={msg.text} />;
            }

            if (msg.type === "case") {
              return <AssistantCaseMessage key={index} data={msg.data} />;
            }

            return (
              <AssistantTextMessage
                key={index}
                text={msg.text}
                isFallback={msg.type === "fallback"}
              />
            );
          })}
        </div>

        <div className="border-t border-gray-300 dark:border-gray-800 bg-[#efeee8]/90 dark:bg-[#121212]/90 backdrop-blur px-4 pt-2 pb-3">
          {messages.length < 4 && (
            <div className="mb-2 flex gap-2 overflow-x-auto pb-1">
              {SUGGESTED_QUESTIONS.map((question) => (
                <button
                  key={question}
                  onClick={() => handleSend(question)}
                  className="shrink-0 rounded-full bg-white dark:bg-[#1a1a1a] px-3 py-1.5 text-xs font-medium text-gray-700 dark:text-gray-200 shadow-sm ring-1 ring-gray-200 dark:ring-gray-800"
                >
                  {question}
                </button>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend(input)}
              placeholder="Ask about the case..."
              className="flex-1 rounded-xl bg-white dark:bg-[#1a1a1a] px-4 py-3 text-sm text-black dark:text-white outline-none ring-1 ring-gray-200 dark:ring-gray-800"
            />
            <button
              onClick={() => handleSend(input)}
              disabled={!input.trim()}
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#16a085] text-white disabled:opacity-30"
            >
              ↑
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}