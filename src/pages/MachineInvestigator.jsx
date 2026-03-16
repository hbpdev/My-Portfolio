import { useEffect, useRef, useState } from "react";

const CASE_NAME = "Operation Nightfall";
const CASE_SUBTITLE = "Case-Specific Forensic Query Interface";
const CASE_ID = "ON-2024-001";
const EVIDENCE_COUNT = 12;
const SYSTEM_MODE = "Constrained Demo";
const MODEL_STATE = "Loaded";

const SUGGESTED_QUESTIONS = [
  "Incident summary",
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
    intent: "Incident Summary",
    threatScore: 72,
    relevance: [
      { label: "Communications Log", score: 91 },
      { label: "Timeline Notes", score: 87 },
      { label: "Device Extraction", score: 79 },
    ],
    trace: [
      "Query tokenised and normalised",
      "Intent classified as incident_summary",
      "Artefacts ranked by semantic relevance",
      "Top evidence merged into constrained output",
    ],
  },
  suspect: {
    answer:
      "The main suspect is Marcus Hale, age 34, a former IT contractor with prior access to internal banking systems. Hale was identified through device forensics and corroborated by CCTV footage near key transaction points.",
    evidence: ["Device Extraction", "CCTV Footage", "Location Correlation"],
    confidence: "High",
    intent: "Suspect Identification",
    threatScore: 84,
    relevance: [
      { label: "Device Extraction", score: 94 },
      { label: "CCTV Footage", score: 86 },
      { label: "Location Correlation", score: 82 },
    ],
    trace: [
      "Query mapped to suspect_identification",
      "Named entity alignment performed",
      "Corroborating artefacts prioritised",
      "Identity response assembled from top-ranked matches",
    ],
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
    intent: "Evidence Correlation",
    threatScore: 91,
    relevance: [
      { label: "Device Extraction", score: 94 },
      { label: "Communications Log", score: 88 },
      { label: "CCTV Footage", score: 81 },
      { label: "Location Correlation", score: 77 },
    ],
    trace: [
      "Intent classified as evidence_correlation",
      "Cross-source artefact matching initiated",
      "Highest-scoring corroborative items selected",
      "Response synthesised using constrained evidence scope",
    ],
  },
  timeline: {
    answer:
      "The operation spanned from January 2023 to March 2024. Initial reconnaissance began in Q1 2023, test transactions occurred in Q2, the main fraud wave ran from September 2023 to January 2024, and the suspect was apprehended in March 2024 following a device seizure.",
    evidence: ["Timeline Notes", "Communications Log", "Device Extraction"],
    confidence: "Medium",
    intent: "Timeline Reconstruction",
    threatScore: 68,
    relevance: [
      { label: "Timeline Notes", score: 93 },
      { label: "Communications Log", score: 84 },
      { label: "Device Extraction", score: 72 },
    ],
    trace: [
      "Temporal markers extracted from query",
      "Case chronology reconstructed from indexed artefacts",
      "Sequence consistency check completed",
      "Timeline summary generated",
    ],
  },
  device: {
    answer:
      "Three devices were recovered: one Samsung Galaxy S21 as the primary communications device, one HP laptop containing transaction spreadsheets and VPN logs, and one USB drive with encrypted wallet files. All devices were forensically imaged and analysed.",
    evidence: ["Device Extraction", "Communications Log"],
    confidence: "High",
    intent: "Device Recovery",
    threatScore: 77,
    relevance: [
      { label: "Device Extraction", score: 96 },
      { label: "Communications Log", score: 83 },
    ],
    trace: [
      "Query mapped to device_recovery",
      "Recovered hardware records indexed",
      "Associated forensic artefacts linked",
      "Device-focused response composed",
    ],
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
      text: `Session initialised. ${CASE_NAME} loaded. Query the case file for suspect, evidence, timeline, or device artefacts.`,
    };
  }

  if (
    q.includes("what happened") ||
    q.includes("case summary") ||
    q.includes("summary") ||
    q.includes("overview") ||
    q.includes("incident summary")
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
    <div className="flex justify-end px-3">
      <div className="max-w-[88%] rounded-2xl rounded-br-md bg-[#16a085] px-4 py-2.5 text-sm font-medium text-white shadow-md">
        {text}
      </div>
    </div>
  );
}

function AssistantTextMessage({ text, isFallback = false }) {
  return (
    <div className="px-3">
      <div
        className={`max-w-[90%] rounded-2xl rounded-bl-md px-4 py-2.5 text-sm shadow-md ring-1 ${
          isFallback
            ? "bg-red-50 text-red-900 ring-red-200 dark:bg-red-950/40 dark:text-red-200 dark:ring-red-900/40"
            : "bg-white/80 text-gray-900 ring-gray-200 dark:bg-[#171717] dark:text-gray-100 dark:ring-gray-800"
        }`}
      >
        {text}
      </div>
    </div>
  );
}

function MetaPill({ label, value }) {
  return (
    <div className="rounded-lg bg-white/70 dark:bg-[#171717] px-2.5 py-2 ring-1 ring-gray-200 dark:ring-gray-800">
      <div className="text-[10px] uppercase tracking-wide text-gray-500 dark:text-gray-400">
        {label}
      </div>
      <div className="mt-0.5 font-mono text-[11px] text-gray-900 dark:text-gray-100">
        {value}
      </div>
    </div>
  );
}

function AssistantCaseMessage({ data, expanded, onToggle }) {
  const confidenceStyles = {
    High: "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300",
    Medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300",
    Low: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300",
  };

  const getThreatStyle = (score) => {
    if (score >= 85) return "text-red-600 dark:text-red-400";
    if (score >= 70) return "text-yellow-600 dark:text-yellow-400";
    return "text-green-600 dark:text-green-400";
  };

  return (
    <div className="px-3">
      <div className="rounded-2xl bg-white/85 dark:bg-[#171717] p-4 shadow-md ring-1 ring-gray-200 dark:ring-gray-800 relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <div className="absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[shimmer_1.4s_ease]"></div>
        </div>

        <div className="relative">
          <div className="mb-2 flex items-center justify-between gap-3">
            <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#16a085]">
              Analysis Output
            </div>
            <div className="text-[10px] font-mono text-gray-500 dark:text-gray-400">
              Intent: {data.intent}
            </div>
          </div>

          <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">
            Response
          </div>
          <p className="mt-1 text-sm leading-relaxed text-gray-900 dark:text-gray-100">
            {data.answer}
          </p>

          <div className="mt-3 grid grid-cols-3 gap-2 text-[11px]">
            <div className="rounded-xl bg-gray-50 dark:bg-[#101010] px-2.5 py-2 ring-1 ring-gray-200 dark:ring-gray-800">
              <div className="font-mono uppercase text-[10px] text-gray-500 dark:text-gray-400">
                Confidence
              </div>
              <div className="mt-1">
                <span
                  className={`inline-flex rounded-full px-2 py-1 text-[10px] font-semibold ${confidenceStyles[data.confidence]}`}
                >
                  {data.confidence}
                </span>
              </div>
            </div>

            <div className="rounded-xl bg-gray-50 dark:bg-[#101010] px-2.5 py-2 ring-1 ring-gray-200 dark:ring-gray-800">
              <div className="font-mono uppercase text-[10px] text-gray-500 dark:text-gray-400">
                Threat Score
              </div>
              <div className={`mt-1 font-mono font-semibold ${getThreatStyle(data.threatScore)}`}>
                {data.threatScore}/100
              </div>
            </div>

            <div className="rounded-xl bg-gray-50 dark:bg-[#101010] px-2.5 py-2 ring-1 ring-gray-200 dark:ring-gray-800">
              <div className="font-mono uppercase text-[10px] text-gray-500 dark:text-gray-400">
                Matches
              </div>
              <div className="mt-1 font-mono font-semibold text-gray-900 dark:text-gray-100">
                {data.relevance.length}
              </div>
            </div>
          </div>

          <div className="mt-3">
            <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">
              Referenced Artefacts
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {data.evidence.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-gray-100 dark:bg-gray-800 px-2.5 py-1 text-[11px] font-medium text-gray-700 dark:text-gray-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <button
            onClick={onToggle}
            className="mt-4 text-xs font-semibold text-[#16a085]"
          >
            {expanded ? "Hide analysis trace" : "View analysis trace"}
          </button>

          {expanded && (
            <div className="mt-3 rounded-xl bg-[#0d1117] px-3 py-3 text-green-400 ring-1 ring-[#1e2732]">
              <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-green-300">
                Analysis Trace
              </div>

              <div className="mt-3">
                <div className="text-[11px] font-mono text-green-300">Relevance Ranking</div>
                <div className="mt-2 space-y-2">
                  {data.relevance.map((item) => (
                    <div key={item.label}>
                      <div className="mb-1 flex items-center justify-between text-[11px] font-mono">
                        <span>{item.label}</span>
                        <span>{item.score}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/10">
                        <div
                          className="h-1.5 rounded-full bg-[#16a085]"
                          style={{ width: `${item.score}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <div className="text-[11px] font-mono text-green-300">Processing Steps</div>
                <ul className="mt-2 space-y-1.5 text-[11px] font-mono text-green-400">
                  {data.trace.map((step) => (
                    <li key={step}>[{">"}] {step}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function MachineInvestigator() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [openAnalysisIndex, setOpenAnalysisIndex] = useState(null);
  const [terminalLogs, setTerminalLogs] = useState([
    "[INIT] Case package mounted",
    "[INDEX] Evidence registry loaded",
    "[MODE] Constrained demo mode enabled",
    "[READY] Awaiting analyst query",
  ]);
  const scrollRef = useRef(null);
  const terminalRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  useEffect(() => {
    terminalRef.current?.scrollTo({
      top: terminalRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [terminalLogs]);

  const handleSend = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const result = getResponse(trimmed);

    let assistantMessage;
    let newLogs = [`[QUERY] ${trimmed}`];

    if (result.type === "greeting") {
      assistantMessage = {
        role: "assistant",
        type: "greeting",
        text: result.text,
      };
      newLogs = [...newLogs, "[INFO] Greeting intent detected", "[OUTPUT] Session message returned"];
    } else if (result.type === "case") {
      assistantMessage = {
        role: "assistant",
        type: "case",
        data: result.data,
      };
      newLogs = [
        ...newLogs,
        `[INTENT] ${result.data.intent}`,
        `[SCORE] Threat score ${result.data.threatScore}/100`,
        `[MATCH] Top artefact: ${result.data.relevance[0].label} (${result.data.relevance[0].score}%)`,
        "[OUTPUT] Response synthesised",
      ];
    } else {
      assistantMessage = {
        role: "assistant",
        type: "fallback",
        text: result.text,
      };
      newLogs = [
        ...newLogs,
        "[WARN] No supported intent matched",
        "[OUTPUT] Fallback response returned",
      ];
    }

    setMessages((prev) => [
      ...prev,
      { role: "user", text: trimmed },
      assistantMessage,
    ]);

    setTerminalLogs((prev) => [...prev.slice(-8), ...newLogs]);
    setOpenAnalysisIndex(null);
    setInput("");
  };

  return (
    <main className="h-[100dvh] overflow-hidden bg-[#efeee8] dark:bg-[#121212] text-black dark:text-white">
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
      `}</style>

      <div className="mx-auto flex h-[100dvh] max-w-lg flex-col overflow-hidden">
        <header className="shrink-0 border-b border-gray-300 dark:border-gray-800 bg-[#efeee8]/90 dark:bg-[#121212]/90 backdrop-blur px-4 pt-4 pb-3">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#16a085]/10 text-[#16a085] text-sm font-bold">
              MI
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-3">
                <h1 className="text-lg font-bold tracking-tight">{CASE_NAME}</h1>
                <span className="rounded-full bg-[#16a085]/10 px-2 py-1 text-[10px] font-mono uppercase tracking-wide text-[#16a085]">
                  {MODEL_STATE}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-gray-600 dark:text-gray-400">
                {CASE_SUBTITLE}
              </p>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <MetaPill label="Case ID" value={CASE_ID} />
            <MetaPill label="Status" value="Loaded" />
            <MetaPill label="Artefacts" value={String(EVIDENCE_COUNT)} />
            <MetaPill label="Mode" value={SYSTEM_MODE} />
          </div>
        </header>

        <div ref={scrollRef} className="flex-1 overflow-y-auto py-3 space-y-3">
          {messages.length === 0 && (
            <div className="flex h-full items-center justify-center px-6">
              <div className="rounded-2xl bg-white/70 dark:bg-[#171717] p-5 text-center ring-1 ring-gray-200 dark:ring-gray-800">
                <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#16a085]">
                  System Ready
                </div>
                <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
                  Case file loaded successfully. Awaiting analyst query.
                </p>
              </div>
            </div>
          )}

          {messages.map((msg, index) => {
            if (msg.role === "user") {
              return <UserMessage key={index} text={msg.text} />;
            }

            if (msg.type === "case") {
              return (
                <AssistantCaseMessage
                  key={index}
                  data={msg.data}
                  expanded={openAnalysisIndex === index}
                  onToggle={() =>
                    setOpenAnalysisIndex(openAnalysisIndex === index ? null : index)
                  }
                />
              );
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

        <div className="shrink-0 border-t border-gray-300 dark:border-gray-800 bg-[#efeee8]/95 dark:bg-[#121212]/95 backdrop-blur px-3 pt-2 pb-3">
          <div
            ref={terminalRef}
            className="mb-2 max-h-24 overflow-y-auto rounded-xl bg-[#0d1117] px-3 py-2 text-[10px] font-mono text-green-400 ring-1 ring-[#1e2732]"
          >
            {terminalLogs.map((log, i) => (
              <div key={`${log}-${i}`} className="leading-5">
                {log}
              </div>
            ))}
          </div>

          <div className="mb-2 flex gap-2 overflow-x-auto pb-1">
            {SUGGESTED_QUESTIONS.map((question) => (
              <button
                key={question}
                onClick={() => handleSend(question)}
                className="shrink-0 rounded-full bg-white dark:bg-[#171717] px-3 py-1.5 text-[11px] font-medium text-gray-700 dark:text-gray-200 shadow-sm ring-1 ring-gray-200 dark:ring-gray-800"
              >
                {question}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend(input)}
              placeholder="Query case evidence..."
              className="flex-1 rounded-xl bg-white dark:bg-[#171717] px-4 py-3 text-sm text-black dark:text-white outline-none ring-1 ring-gray-200 dark:ring-gray-800"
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