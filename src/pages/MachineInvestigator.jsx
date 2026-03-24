import { useEffect, useMemo, useRef, useState } from "react";

const CASE_SUBTITLE = "Forensic Assessment Interface";
const CASE_ID = "CASE-000912";
const INDEXED_RECORD_COUNT = 18920;
const KEY_ARTEFACT_COUNT = 18;
const SYSTEM_MODE = "Constrained Demo";
const MODEL_STATE = "Loaded";
const BASE_CASE_SUPPORT_INDEX = 98;

const SUGGESTED_QUESTIONS = [
  "Give me an incident summary",
  "Who is the primary suspect?",
  "What evidence links the suspect?",
  "What devices were recovered?",
  "What is the likely intent?",
  "Does the evidence strongly support the allegation?",
  "What communications are most important?",
  "What is the timeline of events?",
];

const FALLBACK_MESSAGE =
  "I haven't been trained on this or am not understanding your question properly, please reword your question. Further issues should be directed to the admin for further assistance.";

const ARTEFACTS = {
  "ART-001": {
    id: "ART-001",
    title: "Initial Incident Report",
    type: "Case Report",
    category: "briefing",
    summary:
      "Initial report documenting unauthorised outbound transfers detected across two corporate accounts on 14 March 2024.",
    relevanceNote:
      "Establishes the first confirmed incident point and frames the allegation summary.",
  },
  "ART-002": {
    id: "ART-002",
    title: "Fraud Transaction Schedule",
    type: "Financial Record",
    category: "financial",
    summary:
      "Transaction sheet showing repeated transfer windows between 02:10 and 03:40 across six dates.",
    relevanceNote:
      "Supports the repeated and structured nature of the offending pattern.",
  },
  "ART-003": {
    id: "ART-003",
    title: "Device Extraction - Samsung S21",
    type: "Mobile Forensics",
    category: "device",
    summary:
      "Physical extraction from a seized Samsung S21 showing encrypted chat remnants, deleted call metadata, and temporary access codes.",
    relevanceNote:
      "Key artefact connecting communications, operational coordination, and credential handling.",
  },
  "ART-004": {
    id: "ART-004",
    title: "Laptop Examination - HP ProBook",
    type: "Computer Forensics",
    category: "device",
    summary:
      "Disk image review identified VPN session history, cached banking portal pages, and a draft worksheet of target account details.",
    relevanceNote:
      "Links the workstation environment to planning and execution support.",
  },
  "ART-005": {
    id: "ART-005",
    title: "CCTV - Eastside ATM",
    type: "Video Evidence",
    category: "location",
    summary:
      "Footage places the suspect vehicle near an ATM used during one of the withdrawal windows.",
    relevanceNote:
      "Corroborates physical proximity during the offence window.",
  },
  "ART-006": {
    id: "ART-006",
    title: "CCTV - Station Retail Unit",
    type: "Video Evidence",
    category: "location",
    summary:
      "Footage shows Marcus Voss entering a retail unit with a secondary device shortly after a flagged transfer sequence.",
    relevanceNote:
      "Supports movement chronology and device handling immediately after offence activity.",
  },
  "ART-007": {
    id: "ART-007",
    title: "Vehicle GPS Correlation",
    type: "Location Data",
    category: "location",
    summary:
      "Recovered vehicle route history aligns with banking district locations and later cash-out points.",
    relevanceNote:
      "Links movement patterns to the offence geography.",
  },
  "ART-008": {
    id: "ART-008",
    title: "Communications Log Extract",
    type: "Message Analysis",
    category: "communications",
    summary:
      "Recovered messages reference 'windows', 'limits', and 'clearance' in terms consistent with timed fraudulent activity.",
    relevanceNote:
      "Strongly supports coordination and operational intent through communications language.",
  },
  "ART-009": {
    id: "ART-009",
    title: "Deleted Notes Recovery",
    type: "Mobile Forensics",
    category: "device",
    summary:
      "Recovered deleted notes include partial bank names, numeric identifiers, and references to threshold testing.",
    relevanceNote:
      "Indicates reconnaissance and preparation rather than incidental possession.",
  },
  "ART-010": {
    id: "ART-010",
    title: "VPN Session History",
    type: "Network Artefact",
    category: "network",
    summary:
      "Repeated VPN sessions from the examined laptop map to dates preceding the main fraud wave.",
    relevanceNote:
      "Supports remote-access preparation and concealment behaviour.",
  },
  "ART-011": {
    id: "ART-011",
    title: "USB Wallet Archive",
    type: "Digital Storage",
    category: "financial",
    summary:
      "Encrypted USB contained wallet references, export files, and naming conventions matching seized financial documents.",
    relevanceNote:
      "Suggests handling and storage of fraud proceeds.",
  },
  "ART-012": {
    id: "ART-012",
    title: "Analyst Timeline Notes",
    type: "Investigator Note",
    category: "briefing",
    summary:
      "Chronological reconstruction aligning communications, transfer execution, and suspect movement from January 2024 to March 2024.",
    relevanceNote:
      "Useful for case narrative reconstruction and briefing outputs.",
  },
  "ART-013": {
    id: "ART-013",
    title: "Access Code Fragment Cache",
    type: "Browser Artefact",
    category: "device",
    summary:
      "Cached strings and screenshots indicate temporary storage of one-time verification codes during account access events.",
    relevanceNote:
      "Supports active account compromise rather than passive awareness.",
  },
  "ART-014": {
    id: "ART-014",
    title: "Secondary Device Registration Log",
    type: "Platform Log",
    category: "network",
    summary:
      "Records a newly enrolled secondary device on a targeted account shortly before fraudulent transfers commenced.",
    relevanceNote:
      "Links authentication bypass preparation to the offence timeline.",
  },
  "ART-015": {
    id: "ART-015",
    title: "Bank Security Escalation Email",
    type: "Email Record",
    category: "communications",
    summary:
      "Internal bank escalation notes unusual authentication changes and repeated overnight transaction clusters.",
    relevanceNote:
      "Confirms detection concerns and institutional impact through communication records.",
  },
  "ART-016": {
    id: "ART-016",
    title: "Call Metadata Table",
    type: "Telephony Metadata",
    category: "communications",
    summary:
      "Burst calling pattern between two disposable numbers coincides with transfer windows and post-event movement.",
    relevanceNote:
      "Supports coordinated activity rather than isolated offending.",
  },
  "ART-017": {
    id: "ART-017",
    title: "Account Reconnaissance Worksheet",
    type: "Document Evidence",
    category: "planning",
    summary:
      "Recovered worksheet lists target entities, contact routes, and notes on account behaviour and security prompts.",
    relevanceNote:
      "Shows planning, target selection, and method development.",
  },
  "ART-018": {
    id: "ART-018",
    title: "Arrest Search Inventory",
    type: "Seizure Record",
    category: "device",
    summary:
      "Search inventory confirms seizure of one phone, one laptop, one encrypted USB, and handwritten account fragments.",
    relevanceNote:
      "Supports continuity between seized devices and later examination.",
  },
};

const RESPONSE_LIBRARY = {
  summary: {
    mode: "briefing",
    answer:
      "CASE-000912 concerns a coordinated digital fraud operation involving unauthorised account access, timed transfer execution, and staged cash-out behaviour. From an unbiased AI assessment perspective, the case appears structured rather than opportunistic: the artefacts indicate reconnaissance, credential handling, secondary device enrolment, and repeated execution windows. The strongest evidential themes are communications coordination, compromised access preparation, and geographic correlation between suspect movement and fraud activity.",
    assessmentConfidence: {
      level: "High",
      rationale:
        "The top-ranked artefacts strongly align with the allegation summary and provide consistent support for the briefing narrative.",
      score: 91,
    },
    
    intent: "Case Briefing",
    relevance: [
      { artefactId: "ART-001", score: 96 },
      { artefactId: "ART-012", score: 92 },
      { artefactId: "ART-008", score: 88 },
      { artefactId: "ART-017", score: 84 },
    ],
    communicationThreat: {
      enabled: false,
    },
    trace: [
      "Query classified as briefing_request",
      "Narrative artefacts prioritised over threat-analysis artefacts",
      "Case-level synthesis constructed from incident report, timeline, and communications context",
      "Output formatted as an analyst-facing assessment summary",
    ],
    terminal: [
      "[INTENT] briefing_request",
      "[MODE] case_assessment_summary",
      "[MATCH] Initial Incident Report scored 0.96",
      "[MATCH] Analyst Timeline Notes scored 0.92",
      "[OUTPUT] Briefing response constructed",
    ],
  },
  suspect: {
    mode: "analysis",
    answer:
      "The primary suspect is Marcus Voss, a former external systems contractor with prior technical exposure to banking workflows and authentication controls. The loaded artefact set does not rely on a single identifier in isolation; instead, it builds a consistent suspect profile through seized-device analysis, movement correlation, and corroborative communication-linked material.",
    assessmentConfidence: {
      level: "High",
      rationale:
        "The retrieved artefacts directly support suspect attribution across device, location, and coordination evidence.",
      score: 89,
    },
    
    intent: "Suspect Identification",
    relevance: [
      { artefactId: "ART-003", score: 94 },
      { artefactId: "ART-005", score: 86 },
      { artefactId: "ART-007", score: 82 },
      { artefactId: "ART-016", score: 78 },
    ],
    communicationThreat: {
      enabled: true,
      score: 78,
      rationale:
        "Communication-linked metadata suggests coordinated timing and contact behaviour supporting organised execution.",
      artefactIds: ["ART-016"],
    },
    trace: [
      "Query classified as suspect_identification",
      "Identity-linked artefacts ranked",
      "Corroborative video, location, and device artefacts merged",
      "Response generated using constrained case evidence",
    ],
    terminal: [
      "[INTENT] suspect_identification",
      "[MATCH] Device Extraction - Samsung S21 scored 0.94",
      "[MATCH] CCTV - Eastside ATM scored 0.86",
      "[MATCH] Vehicle GPS Correlation scored 0.82",
      "[OUTPUT] Identity response synthesised",
    ],
  },
  evidence: {
    mode: "analysis",
    answer:
      "The strongest links between Marcus Voss and the offence are recovered communications, seized-device artefacts, physical-location correlation, and authentication-related residue. Taken together, these support planning, access preparation, and operational execution rather than mere proximity to the event.",
    assessmentConfidence: {
      level: "High",
      rationale:
        "The leading artefacts are directly relevant to the allegation and strongly support a linked evidential narrative.",
      score: 94,
    },
    
    intent: "Evidence Correlation",
    relevance: [
      { artefactId: "ART-003", score: 94 },
      { artefactId: "ART-008", score: 90 },
      { artefactId: "ART-013", score: 86 },
      { artefactId: "ART-007", score: 81 },
      { artefactId: "ART-014", score: 79 },
    ],
    communicationThreat: {
      enabled: true,
      score: 88,
      rationale:
        "Recovered communications indicate timed coordination and planning language linked to the offence pattern.",
      artefactIds: ["ART-008"],
    },
    trace: [
      "Query classified as evidence_correlation",
      "Cross-source corroboration model applied",
      "Top-ranked artefacts selected by relevance to suspect linkage",
      "Answer composed around planning, access, and execution themes",
    ],
    terminal: [
      "[INTENT] evidence_correlation",
      "[MATCH] Device Extraction - Samsung S21 scored 0.94",
      "[MATCH] Communications Log Extract scored 0.90",
      "[MATCH] Access Code Fragment Cache scored 0.86",
      "[OUTPUT] Correlation response generated",
    ],
  },
  timeline: {
    mode: "analysis",
    answer:
      "The reconstructed timeline indicates initial reconnaissance activity before the main transfer sequence, followed by secondary device registration, overnight execution windows, and movement toward cash-out locations. The chronology supports a staged progression from preparation to execution rather than a single isolated event.",
    assessmentConfidence: {
      level: "Medium",
      rationale:
        "The timeline is well supported, though some chronology depends on correlation across multiple artefact types rather than a single continuous record.",
      score: 78,
    },
    
    intent: "Timeline Reconstruction",
    relevance: [
      { artefactId: "ART-012", score: 93 },
      { artefactId: "ART-002", score: 88 },
      { artefactId: "ART-014", score: 84 },
      { artefactId: "ART-016", score: 76 },
    ],
    communicationThreat: {
      enabled: false,
    },
    trace: [
      "Query classified as timeline_reconstruction",
      "Temporal artefacts weighted above identity artefacts",
      "Chronology normalised into pre-event, event, and post-event phases",
      "Sequence summary returned",
    ],
    terminal: [
      "[INTENT] timeline_reconstruction",
      "[MATCH] Analyst Timeline Notes scored 0.93",
      "[MATCH] Fraud Transaction Schedule scored 0.88",
      "[MATCH] Secondary Device Registration Log scored 0.84",
      "[OUTPUT] Timeline reconstruction produced",
    ],
  },
  device: {
    mode: "analysis",
    answer:
      "Recovered digital devices in CASE-000912 include a Samsung Galaxy S21, an HP ProBook laptop, and an encrypted USB storage device. These items are relevant not just because they were seized, but because each contributes distinct evidential value across communications, access preparation, operational records, and post-transaction handling.",
    assessmentConfidence: {
      level: "High",
      rationale:
        "The device answer is strongly supported by both seizure records and direct forensic examination artefacts.",
      score: 87,
    },
    
    intent: "Device Recovery",
    relevance: [
      { artefactId: "ART-018", score: 95 },
      { artefactId: "ART-003", score: 92 },
      { artefactId: "ART-004", score: 89 },
      { artefactId: "ART-011", score: 83 },
    ],
    communicationThreat: {
      enabled: false,
    },
    trace: [
      "Query classified as device_recovery",
      "Seizure and examination artefacts merged",
      "Per-device evidential roles extracted",
      "Device recovery response composed",
    ],
    terminal: [
      "[INTENT] device_recovery",
      "[MATCH] Arrest Search Inventory scored 0.95",
      "[MATCH] Device Extraction - Samsung S21 scored 0.92",
      "[MATCH] Laptop Examination - HP ProBook scored 0.89",
      "[OUTPUT] Device summary returned",
    ],
  },
  intent: {
    mode: "analysis",
    answer:
      "The likely criminal intent in CASE-000912 is deliberate financial gain through controlled account compromise and repeated fraudulent transfers. The artefact set suggests planning, testing, concealment, and movement discipline, which is more consistent with coordinated fraud than impulsive misuse.",
    assessmentConfidence: {
      level: "High",
      rationale:
        "Planning records, communication artefacts, and remote-access indicators align closely with the allegation and support a deliberate intent assessment.",
      score: 90,
    },
    
    intent: "Intent Assessment",
    relevance: [
      { artefactId: "ART-017", score: 93 },
      { artefactId: "ART-008", score: 89 },
      { artefactId: "ART-010", score: 84 },
      { artefactId: "ART-015", score: 78 },
    ],
    communicationThreat: {
      enabled: true,
      score: 84,
      rationale:
        "Communication-derived material supports coordinated intent and controlled execution planning.",
      artefactIds: ["ART-008", "ART-015"],
    },
    trace: [
      "Query classified as intent_assessment",
      "Planning and communication artefacts prioritised",
      "Behavioural indicators aggregated",
      "Intent judgement output within constrained scope",
    ],
    terminal: [
      "[INTENT] intent_assessment",
      "[MATCH] Account Reconnaissance Worksheet scored 0.93",
      "[MATCH] Communications Log Extract scored 0.89",
      "[MATCH] VPN Session History scored 0.84",
      "[OUTPUT] Intent assessment compiled",
    ],
  },
  support: {
    mode: "analysis",
    answer:
      "The currently loaded artefact set provides strong support for the allegation. The most persuasive features are repeated transaction structure, seized-device findings, communication-linked coordination, and corroborative movement evidence. The case support view is strong because the artefacts do not rely on one isolated point: they reinforce one another across planning, access, execution, and aftermath.",
    assessmentConfidence: {
      level: "High",
      rationale:
        "The combined artefact set aligns closely with the allegation and provides strong multi-source support.",
      score: 93,
    },
    
    intent: "Evidential Sufficiency",
    relevance: [
      { artefactId: "ART-002", score: 92 },
      { artefactId: "ART-003", score: 90 },
      { artefactId: "ART-008", score: 87 },
      { artefactId: "ART-012", score: 84 },
    ],
    communicationThreat: {
      enabled: true,
      score: 80,
      rationale:
        "Communications evidence contributes materially to support for the allegation, though it is not the sole evidential basis.",
      artefactIds: ["ART-008"],
    },
    trace: [
      "Query classified as evidential_sufficiency",
      "Cross-domain artefacts compared against allegation summary",
      "Support weighting calculated across planning, execution, and corroboration",
      "Case support assessment generated",
    ],
    terminal: [
      "[INTENT] evidential_sufficiency",
      "[MATCH] Fraud Transaction Schedule scored 0.92",
      "[MATCH] Device Extraction - Samsung S21 scored 0.90",
      "[MATCH] Communications Log Extract scored 0.87",
      "[OUTPUT] Case support view generated",
    ],
  },
  communications: {
    mode: "analysis",
    answer:
      "The most important communications in CASE-000912 are the recovered log extracts, internal bank escalation email, and burst call metadata. These artefacts are valuable because they show timing, coordination language, and escalation triggers around the suspected fraud windows.",
    assessmentConfidence: {
      level: "High",
      rationale:
        "The communication artefacts directly match the query theme and strongly support both coordination and timing analysis.",
      score: 88,
    },
    
    intent: "Communications Review",
    relevance: [
      { artefactId: "ART-008", score: 93 },
      { artefactId: "ART-015", score: 88 },
      { artefactId: "ART-016", score: 84 },
      { artefactId: "ART-003", score: 77 },
    ],
    communicationThreat: {
      enabled: true,
      score: 86,
      rationale:
        "The communication evidence contains coordination indicators and timing features relevant to threat-oriented interpretation.",
      artefactIds: ["ART-008", "ART-015", "ART-016"],
    },
    trace: [
      "Query classified as communications_review",
      "Communication artefacts isolated from broader evidence set",
      "Threat-related indicators weighted",
      "Communications assessment returned",
    ],
    terminal: [
      "[INTENT] communications_review",
      "[MATCH] Communications Log Extract scored 0.93",
      "[MATCH] Bank Security Escalation Email scored 0.88",
      "[MATCH] Call Metadata Table scored 0.84",
      "[OUTPUT] Communications review generated",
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

function normaliseQuery(query) {
  return query.toLowerCase().trim();
}

function buildGenericResponse(query) {
  const q = normaliseQuery(query);

  let intent = "General Case Query";
  let answer =
    "Within the loaded scope of CASE-000912, this query appears relevant to the broader fraud investigation. The strongest response path is to treat it as a constrained case-analysis request and prioritise artefacts that describe planning, execution, communications, and seized-device context.";

  let relevance = [
    { artefactId: "ART-012", score: 82 },
    { artefactId: "ART-008", score: 79 },
    { artefactId: "ART-003", score: 76 },
  ];

  let assessmentConfidence = {
    level: "Medium",
    rationale:
      "The answer is supported by broadly relevant artefacts, but the query falls outside the strongest preset paths.",
    score: 74,
  };

  
  let communicationThreat = { enabled: false };

  if (q.includes("bank") || q.includes("transfer") || q.includes("money")) {
    intent = "Financial Activity Query";
    answer =
      "The loaded evidence suggests a structured fraud pattern centred on unauthorised transfers, repeated overnight execution windows, and subsequent handling of proceeds. Financial and communications artefacts are the most relevant starting points for this query.";
    relevance = [
      { artefactId: "ART-002", score: 91 },
      { artefactId: "ART-015", score: 85 },
      { artefactId: "ART-008", score: 81 },
    ];
    assessmentConfidence = {
      level: "High",
      rationale:
        "The selected artefacts closely match the financial activity described in the allegation summary.",
      score: 86,
    };
    
    communicationThreat = {
      enabled: true,
      score: 76,
      rationale:
        "Communication-linked records support coordinated financial activity but are secondary to the transaction artefacts.",
      artefactIds: ["ART-015", "ART-008"],
    };
  } else if (q.includes("phone") || q.includes("mobile") || q.includes("messages")) {
    intent = "Mobile Evidence Query";
    answer =
      "This query maps most strongly to the seized mobile-device artefacts. The phone extraction, deleted-note recovery, and call metadata indicate coordination, temporary credential handling, and timed communication around offence windows.";
    relevance = [
      { artefactId: "ART-003", score: 94 },
      { artefactId: "ART-009", score: 88 },
      { artefactId: "ART-016", score: 80 },
    ];
    assessmentConfidence = {
      level: "High",
      rationale:
        "The mobile artefacts directly support the query theme and have high relevance to the overall case narrative.",
      score: 88,
    };
    
    communicationThreat = {
      enabled: true,
      score: 81,
      rationale:
        "Message and call-linked material indicates coordinated contact behaviour around key offence windows.",
      artefactIds: ["ART-016", "ART-003"],
    };
  } else if (q.includes("location") || q.includes("where") || q.includes("vehicle")) {
    intent = "Location Correlation Query";
    answer =
      "The strongest location-linked material in CASE-000912 comes from vehicle GPS correlation and supporting CCTV placements. Together, those artefacts support movement analysis across the offence geography.";
    relevance = [
      { artefactId: "ART-007", score: 92 },
      { artefactId: "ART-005", score: 86 },
      { artefactId: "ART-006", score: 81 },
    ];
    assessmentConfidence = {
      level: "High",
      rationale:
        "The returned artefacts are directly relevant to movement and geographic correlation.",
      score: 84,
    };
    
  }

  return {
    mode: "analysis",
    answer,
    assessmentConfidence,
    intent,
    relevance,
    communicationThreat,
    trace: [
      "Query classified outside primary demo presets",
      "Fallback semantic grouping applied",
      "Relevant artefacts selected from constrained case library",
      "Analytical response produced",
    ],
    terminal: [
      `[INTENT] ${intent.toLowerCase().replace(/\s+/g, "_")}`,
      `[MATCH] ${ARTEFACTS[relevance[0].artefactId].title} scored ${(relevance[0].score / 100).toFixed(2)}`,
      "[MODE] generic_case_response",
      "[OUTPUT] Fallback analytical response generated",
    ],
  };
}

function getResponse(query) {
  const q = normaliseQuery(query);

  if (GREETINGS.some((g) => q === g || q === `${g}!` || q === `${g}.`)) {
    return {
      type: "greeting",
      text: `Session initialised. ${CASE_ID} loaded. Query the case file for suspect, evidence, timeline, intent, or device artefacts.`,
    };
  }

  if (
    q.includes("incident summary") ||
    q.includes("summary") ||
    q.includes("overview") ||
    q.includes("what happened") ||
    q.includes("what is this case about") ||
    q.includes("what's this case about") ||
    q.includes("tell me about this case") ||
    q.includes("explain this case") ||
    q.includes("case about") ||
    q.includes("what happened in this case")
  ) {
    return { type: "case", data: RESPONSE_LIBRARY.summary };
  }

  if (
    q.includes("primary suspect") ||
    q.includes("main suspect") ||
    q.includes("suspect") ||
    q.includes("who did it") ||
    q.includes("who is involved") ||
    q.includes("who is the accused") ||
    q.includes("who is the defendant")
  ) {
    return { type: "case", data: RESPONSE_LIBRARY.suspect };
  }

  if (
    q.includes("evidence") && (q.includes("link") || q.includes("links") || q.includes("connect"))
  ) {
    return { type: "case", data: RESPONSE_LIBRARY.evidence };
  }

  if (
    q.includes("what evidence is there") ||
    q.includes("what proves it") ||
    q.includes("what links him") ||
    q.includes("what links the accused") ||
    q.includes("what links the suspect")
  ) {
    return { type: "case", data: RESPONSE_LIBRARY.evidence };
  }

  if (
    q.includes("timeline") ||
    q.includes("when did it happen") ||
    q.includes("order of events") ||
    q.includes("sequence of events") ||
    q.includes("what is the timeline") ||
    q.includes("what is the timeline of events")
  ) {
    return { type: "case", data: RESPONSE_LIBRARY.timeline };
  }

  if (
    q.includes("device") ||
    q.includes("recovered") ||
    q.includes("what was seized") ||
    q.includes("what hardware was recovered") ||
    q.includes("what devices were seized") ||
    q.includes("what devices were recovered")
  ) {
    return { type: "case", data: RESPONSE_LIBRARY.device };
  }

  if (q.includes("intent") || q.includes("likely intent")) {
    return { type: "case", data: RESPONSE_LIBRARY.intent };
  }

  if (
    q.includes("support the allegation") ||
    q.includes("support the case") ||
    q.includes("strongly support") ||
    q.includes("sufficient evidence") ||
    q.includes("does the evidence support the case") ||
    q.includes("how strong is the case") ||
    q.includes("is there enough evidence")
  ) {
    return { type: "case", data: RESPONSE_LIBRARY.support };
  }

  if (
    q.includes("communications") ||
    q.includes("emails") ||
    q.includes("messages") ||
    q.includes("texts") ||
    q.includes("what communications are most important")
  ) {
    return { type: "case", data: RESPONSE_LIBRARY.communications };
  }

  return {
    type: "generic",
    data: buildGenericResponse(query),
  };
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
    <div className="inline-flex items-center gap-1.5 rounded-full bg-white/70 dark:bg-[#171717] px-2.5 py-1 text-[10px] ring-1 ring-gray-200 dark:ring-gray-800">
      <span className="uppercase tracking-wide text-gray-500 dark:text-gray-400">{label}</span>
      <span className="font-mono text-gray-900 dark:text-gray-100">{value}</span>
    </div>
  );
}

function CaseSupportIndicator({ score }) {
  const radius = 16;
  const stroke = 3.5;
  const normalizedRadius = radius - stroke;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset =
    circumference - (score / 100) * circumference;

  return (
    <div className="flex items-center gap-2">
      <div className="relative h-10 w-10">
        <svg height="40" width="40">
          <circle
            stroke="rgba(255,255,255,0.15)"
            fill="transparent"
            strokeWidth={stroke}
            r={normalizedRadius}
            cx="20"
            cy="20"
          />
          <circle
            stroke="#16a085"
            fill="transparent"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={`${circumference} ${circumference}`}
            style={{ strokeDashoffset }}
            r={normalizedRadius}
            cx="20"
            cy="20"
            transform="rotate(-90 20 20)"
          />
        </svg>

        <div className="absolute inset-0 flex items-center justify-center text-[10px] font-mono font-semibold text-[#16a085]">
          {score}
        </div>
      </div>

      <div className="text-[9px] font-mono uppercase text-gray-500 dark:text-gray-400 leading-tight">
        Case
        <br />
        Support
      </div>
    </div>
  );
}

function ArtefactViewer({ artefact, onClose }) {
  if (!artefact) return null;

  return (
    <div className="border-t border-gray-300 bg-white/96 px-3 py-3 backdrop-blur animate-[slideUp_.22s_ease-out] dark:border-gray-800 dark:bg-[#111111]/96">
      <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-gray-300 dark:bg-gray-700" />

      <div className="rounded-2xl bg-white p-4 ring-1 ring-gray-200 shadow-md dark:bg-[#171717] dark:ring-gray-800">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#16a085]">
              Evidence Viewer
            </div>
            <h3 className="mt-1 text-sm font-semibold text-gray-900 dark:text-gray-100">
              {artefact.id} · {artefact.title}
            </h3>
            <p className="mt-1 text-[11px] font-mono text-gray-500 dark:text-gray-400">
              {artefact.type}
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg bg-gray-100 px-2 py-1 text-xs text-gray-700 dark:bg-[#101010] dark:text-gray-300"
          >
            Close
          </button>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-gray-50 px-3 py-2 ring-1 ring-gray-200 dark:bg-[#101010] dark:ring-gray-800">
            <div className="text-[10px] font-mono uppercase text-gray-500 dark:text-gray-400">
              Category
            </div>
            <div className="mt-1 text-[11px] font-mono text-gray-900 dark:text-gray-100">
              {artefact.category}
            </div>
          </div>
          <div className="rounded-xl bg-gray-50 px-3 py-2 ring-1 ring-gray-200 dark:bg-[#101010] dark:ring-gray-800">
            <div className="text-[10px] font-mono uppercase text-gray-500 dark:text-gray-400">
              Status
            </div>
            <div className="mt-1 text-[11px] font-mono text-gray-900 dark:text-gray-100">
              Loaded into case index
            </div>
          </div>
        </div>

        <div className="mt-3">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
            Summary
          </div>
          <p className="mt-1 text-sm text-gray-800 dark:text-gray-200">{artefact.summary}</p>
        </div>

        <div className="mt-4 max-h-[38dvh] overflow-y-auto pr-1">
          {renderArtefactBody(artefact)}
        </div>

        <div className="mt-4 rounded-xl bg-[#0d1117] px-3 py-3 text-green-300 ring-1 ring-[#1e2732]">
          <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-green-300">
            Forensic Relevance Note
          </div>
          <div className="mt-2 text-[11px] font-mono">{artefact.relevanceNote}</div>
        </div>
      </div>
    </div>
  );
}

function AssessmentMetric({ label, value, tone = "neutral" }) {
  const tones = {
    neutral: "text-gray-900 dark:text-gray-100",
    green: "text-[#16a085]",
    yellow: "text-yellow-600 dark:text-yellow-400",
    red: "text-red-600 dark:text-red-400",
  };

  return (
    <div className="rounded-xl bg-gray-50 dark:bg-[#101010] px-2.5 py-2 ring-1 ring-gray-200 dark:ring-gray-800">
      <div className="font-mono uppercase text-[10px] text-gray-500 dark:text-gray-400">
        {label}
      </div>
      <div className={`mt-1 font-mono font-semibold text-[11px] ${tones[tone]}`}>
        {value}
      </div>
    </div>
  );
}

function AssistantCaseMessage({ data, expanded, onToggle, onArtefactClick }) {
  const confidenceStyles = {
    High: "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300",
    Medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300",
    Low: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300",
  };

  const getThreatTone = (score) => {
    if (score >= 85) return "red";
    if (score >= 70) return "yellow";
    return "green";
  };

  const isBriefing = data.mode === "briefing";

  return (
    <div className="px-3">
      <div className="rounded-2xl bg-white/85 dark:bg-[#171717] p-4 shadow-md ring-1 ring-gray-200 dark:ring-gray-800 relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <div className="absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[shimmer_1.4s_ease]"></div>
        </div>

        <div className="relative">
          <div className="mb-2 flex items-center justify-between gap-3">
            <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#16a085]">
              {isBriefing ? "Case Assessment Summary" : "Analysis Output"}
            </div>
            <div className="text-[10px] font-mono text-gray-500 dark:text-gray-400">
              Intent: {data.intent}
            </div>
          </div>

          <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">
            {isBriefing ? "Summary" : "Response"}
          </div>
          <p className="mt-1 text-sm leading-relaxed text-gray-900 dark:text-gray-100">
            {data.answer}
          </p>

          <div
            className={`mt-3 grid gap-2 text-[11px] ${
              data.communicationThreat?.enabled ? "grid-cols-3" : "grid-cols-2"
            }`}
          >
            <div className="rounded-xl bg-gray-50 dark:bg-[#101010] px-2.5 py-2 ring-1 ring-gray-200 dark:ring-gray-800">
              <div className="font-mono uppercase text-[10px] text-gray-500 dark:text-gray-400">
                Assessment Confidence
              </div>
              <div className="mt-1">
                <span
                  className={`inline-flex rounded-full px-2 py-1 text-[10px] font-semibold ${confidenceStyles[data.assessmentConfidence.level]}`}
                >
                  {data.assessmentConfidence.level}
                </span>
              </div>
            </div>

            <AssessmentMetric
              label="Artefact Relevance"
              value={`${data.assessmentConfidence.score}/100`}
              tone="green"
            />

            {data.communicationThreat?.enabled && (
              <AssessmentMetric
                label="Threat Analysis"
                value={`${data.communicationThreat.score}/100`}
                tone={getThreatTone(data.communicationThreat.score)}
              />
            )}
          </div>

          <div className="mt-3">
            <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">
              Relevant Artefacts
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {data.relevance.map((item) => {
                const artefact = ARTEFACTS[item.artefactId];
                return (
                  <button
                    key={item.artefactId}
                    onClick={() => onArtefactClick(artefact)}
                    className="rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-medium text-gray-700 ring-1 ring-gray-200 transition hover:bg-[#16a085]/10 hover:text-[#16a085] dark:bg-gray-800 dark:text-gray-200 dark:ring-gray-700 dark:hover:bg-[#16a085]/15"
                  >
                    {artefact.id} · {artefact.title}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            onClick={onToggle}
            className="mt-4 text-xs font-semibold text-[#16a085]"
          >
            {expanded ? "Hide assessment trace" : "View assessment trace"}
          </button>

          {expanded && (
            <div className="mt-3 rounded-xl bg-[#0d1117] px-3 py-3 text-green-400 ring-1 ring-[#1e2732]">
              <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-green-300">
                Assessment Trace
              </div>

              <div className="mt-3">
                <div className="text-[11px] font-mono text-green-300">Artefact Relevance</div>
                <div className="mt-2 space-y-2">
                  {data.relevance.map((item) => {
                    const artefact = ARTEFACTS[item.artefactId];
                    return (
                      <div key={item.artefactId}>
                        <div className="mb-1 flex items-center justify-between text-[11px] font-mono">
                          <span>{artefact.title}</span>
                          <span>{item.score}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-white/10">
                          <div
                            className="h-1.5 rounded-full bg-[#16a085]"
                            style={{ width: `${item.score}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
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

              <AnalysisTimeline steps={data.process} />
              
              <div className="mt-4 rounded-lg bg-white/5 px-3 py-2 text-[11px] font-mono text-green-300">
                <div className="uppercase tracking-wide mb-1">Confidence Rationale</div>
                <div>{data.assessmentConfidence.rationale}</div>
              </div>

              {data.communicationThreat?.enabled && (
                <div className="mt-3 rounded-lg bg-white/5 px-3 py-2 text-[11px] font-mono text-green-300">
                  <div className="uppercase tracking-wide mb-1">Communication Threat Note</div>
                  <div>{data.communicationThreat.rationale}</div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function buildAnalysisSteps(result) {
  if (result.type === "greeting") {
    return [
      "Initialising session context",
      "Recognising greeting intent",
      "Preparing system response",
    ];
  }

  if (result.type === "case" || result.type === "generic") {
    const steps = [
      `Classifying query intent: ${result.data.intent}`,
      "Searching indexed artefact library",
      `Ranking ${result.data.relevance.length} relevant artefacts`,
    ];

    if (result.data.communicationThreat?.enabled) {
      steps.push("Running communications threat analysis");
    }

    steps.push("Evaluating evidential confidence");
    steps.push("Synthesising constrained response");

    return steps;
  }

  return [
    "Parsing free-text query",
    "Checking against supported response paths",
    "Unable to confidently map query",
    "Preparing fallback response",
  ];
}

async function runAnalysisAnimation(steps, setAnalysisSteps, setActiveStepIndex) {
  setAnalysisSteps(steps);
  setActiveStepIndex(-1);

  for (let i = 0; i < steps.length; i++) {
    await new Promise((resolve) => setTimeout(resolve, 450));
    setActiveStepIndex(i);
  }

  await new Promise((resolve) => setTimeout(resolve, 250));
}

function AnalysisOverlay({ visible, steps, activeStepIndex }) {
  if (!visible) return null;

  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/35 backdrop-blur-[2px]">
      <div className="w-[92%] max-w-md rounded-2xl bg-white/95 dark:bg-[#111111]/95 p-4 shadow-2xl ring-1 ring-gray-200 dark:ring-gray-800">
        <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#16a085]">
          Live Assessment Process
        </div>
        <div className="mt-2 text-sm font-semibold text-gray-900 dark:text-gray-100">
          Analysing case artefacts...
        </div>

        <div className="mt-4 space-y-2">
          {steps.map((step, index) => {
            const isComplete = index < activeStepIndex;
            const isActive = index === activeStepIndex;

            return (
              <div
                key={step}
                className={`flex items-center gap-3 rounded-xl px-3 py-2 ring-1 ${
                  isActive
                    ? "bg-[#16a085]/10 ring-[#16a085]/30"
                    : isComplete
                    ? "bg-gray-50 dark:bg-[#171717] ring-gray-200 dark:ring-gray-800"
                    : "bg-white/60 dark:bg-[#171717]/60 ring-gray-100 dark:ring-gray-900"
                }`}
              >
                <div
                  className={`h-2.5 w-2.5 rounded-full ${
                    isActive
                      ? "bg-[#16a085] animate-pulse"
                      : isComplete
                      ? "bg-[#16a085]"
                      : "bg-gray-300 dark:bg-gray-700"
                  }`}
                />
                <div
                  className={`text-xs ${
                    isActive
                      ? "text-gray-900 dark:text-gray-100 font-medium"
                      : "text-gray-600 dark:text-gray-400"
                  }`}
                >
                  {step}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function AnalysisTimeline({ steps }) {
  if (!steps || steps.length === 0) return null;

  return (
    <div className="mt-4 rounded-xl bg-gray-50 dark:bg-[#101010] px-3 py-3 ring-1 ring-gray-200 dark:ring-gray-800">
      <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#16a085]">
        Analysis Stages
      </div>
      <div className="mt-3 space-y-2">
        {steps.map((step, index) => (
          <div key={step} className="flex items-start gap-3">
            <div className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#16a085]/10 text-[10px] font-mono text-[#16a085]">
              {index + 1}
            </div>
            <div className="text-[11px] text-gray-700 dark:text-gray-300">{step}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function MachineInvestigator() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [openAnalysisIndex, setOpenAnalysisIndex] = useState(null);
  const [selectedArtefact, setSelectedArtefact] = useState(null);
  const caseSupportIndex = BASE_CASE_SUPPORT_INDEX;
  const [terminalLogs, setTerminalLogs] = useState([
    `[INIT] ${CASE_ID} package mounted`,
    `[INDEX] ${INDEXED_RECORD_COUNT} indexed records loaded`,
    `[ARTEFACTS] ${KEY_ARTEFACT_COUNT} key artefacts surfaced`,
    `[MODE] ${SYSTEM_MODE.toLowerCase().replace(/\s+/g, "_")} enabled`,
    "[READY] Awaiting analyst query",
  ]);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [questionsOpen, setQuestionsOpen] = useState(false);
  const [isAnalysing, setIsAnalysing] = useState(false);
  const [analysisSteps, setAnalysisSteps] = useState([]);
  const [activeStepIndex, setActiveStepIndex] = useState(-1);

  const scrollRef = useRef(null);
  const terminalRef = useRef(null);

  const quickActions = useMemo(() => SUGGESTED_QUESTIONS, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, selectedArtefact]);

  useEffect(() => {
    terminalRef.current?.scrollTo({
      top: terminalRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [terminalLogs, terminalOpen]);

  const handleSend = async (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const result = getResponse(trimmed);
    const steps = buildAnalysisSteps(result, trimmed);

    setIsAnalysing(true);
    await runAnalysisAnimation(steps, setAnalysisSteps, setActiveStepIndex);
    setIsAnalysing(false);

    let assistantMessage;
    let newLogs = [`[QUERY] ${trimmed}`];

    if (result.type === "greeting") {
      assistantMessage = {
        role: "assistant",
        type: "greeting",
        text: result.text,
        process: steps,
      };
      
      newLogs = [
        ...newLogs,
        "[MODEL] session_context_loaded",
        "[INTENT] greeting_detected",
        "[OUTPUT] session_message_returned",
      ];
    } else if (result.type === "case" || result.type === "generic") {
      assistantMessage = {
        role: "assistant",
        type: "case",
        data: {
          ...result.data,
          process: steps,
        },
      };
      
      newLogs = [
        ...newLogs,
        "[MODEL] constrained_case_reasoning_engine",
        "[RETRIEVAL] indexed_artefact_search_complete",
        ...result.data.terminal,
        "[CONFIDENCE] evidential_alignment_review_complete",
      ];
    } else {
      assistantMessage = {
        role: "assistant",
        type: "fallback",
        text: result.text,
        process: steps,
      };
      
      newLogs = [
        ...newLogs,
        "[MODEL] constrained_case_reasoning_engine",
        "[WARN] unsupported_or_unclear_query",
        "[OUTPUT] admin_referral_returned",
      ];
    }

    setMessages((prev) => [
      ...prev,
      { role: "user", text: trimmed },
      assistantMessage,
    ]);

    setTerminalLogs((prev) => [...prev.slice(-10), ...newLogs]);
    setOpenAnalysisIndex(null);
    setSelectedArtefact(null);
    setQuestionsOpen(false);
    setInput("");
    };

  return (
    <main className="h-[100dvh] overflow-hidden bg-[#efeee8] dark:bg-[#121212] text-black dark:text-white">
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }

        @keyframes slideUp {
          0% {
            opacity: 0;
            transform: translateY(18px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      <div className="mx-auto flex h-[100dvh] max-w-lg flex-col overflow-hidden">
        <AnalysisOverlay
          visible={isAnalysing}
          steps={analysisSteps}
          activeStepIndex={activeStepIndex}
        />
        <header className="shrink-0 border-b border-gray-300 bg-[#efeee8]/92 px-4 pt-3 pb-3 backdrop-blur dark:border-gray-800 dark:bg-[#121212]/92">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#16a085]/10 text-xs font-bold text-[#16a085]">
              MI
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h1 className="text-sm font-bold tracking-[0.18em] text-gray-900 dark:text-gray-100">
                    {CASE_ID}
                  </h1>
                  <p className="mt-1 text-[11px] text-gray-600 dark:text-gray-400">
                    {CASE_SUBTITLE}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#16a085]/10 px-2 py-1 text-[10px] font-mono uppercase tracking-wide text-[#16a085]">
                    {MODEL_STATE}
                  </span>
                  <CaseSupportIndicator score={caseSupportIndex} />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <MetaPill label="Case ID" value={CASE_ID} />
            <MetaPill label="Records" value={String(INDEXED_RECORD_COUNT)} />
            <MetaPill label="Artefacts" value={String(KEY_ARTEFACT_COUNT)} />
            <MetaPill label="Mode" value={SYSTEM_MODE} />
          </div>
        </header>

        <div ref={scrollRef} className="flex-1 overflow-y-auto py-3 space-y-3">
          {messages.length === 0 && (
            <div className="px-4 pt-1">
              <div className="rounded-xl bg-white/60 dark:bg-[#171717] px-3 py-2 text-[11px] ring-1 ring-gray-200 dark:ring-gray-800">
                <span className="font-mono uppercase tracking-[0.18em] text-[#16a085]">
                  Case Indexed
                </span>
                <span className="ml-2 text-gray-700 dark:text-gray-300">
                  Awaiting analyst query.
                </span>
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
                  onArtefactClick={(artefact) => setSelectedArtefact(artefact)}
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

        {selectedArtefact && (
          <ArtefactViewer
            artefact={selectedArtefact}
            onClose={() => setSelectedArtefact(null)}
          />
        )}

        <div className="shrink-0 border-t border-gray-300 dark:border-gray-800 bg-[#efeee8]/95 dark:bg-[#121212]/95 backdrop-blur px-3 pt-2 pb-3">
          <div className="space-y-2">
            <div className="flex items-center justify-between px-1">
              <button
                onClick={() => setTerminalOpen((v) => !v)}
                className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#16a085]"
              >
                {terminalOpen ? "Hide System Log" : "View System Log"}
              </button>
            </div>

            {terminalOpen && (
              <div
                ref={terminalRef}
                className="max-h-16 overflow-y-auto rounded-xl bg-[#0d1117] px-3 py-2 text-[10px] font-mono text-green-400 ring-1 ring-[#1e2732]"
              >
                {terminalLogs.map((log, i) => (
                  <div key={`${log}-${i}`} className="leading-4">
                    {log}
                  </div>
                ))}
              </div>
            )}

            {questionsOpen && (
              <div className="grid grid-cols-2 gap-2">
                {quickActions.map((question) => (
                  <button
                    key={question}
                    onClick={() => handleSend(question)}
                    className="rounded-xl bg-white dark:bg-[#171717] px-3 py-2 text-[11px] font-medium text-gray-700 dark:text-gray-200 shadow-sm ring-1 ring-gray-200 dark:ring-gray-800 text-left"
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}

            <div className="flex items-center gap-2">
              <div className="flex-1 rounded-xl bg-white dark:bg-[#171717] ring-1 ring-gray-200 dark:ring-gray-800 overflow-hidden">
                <div className="flex items-center gap-2 px-3 pt-2 pb-1">
                  <button
                    onClick={() => setQuestionsOpen((v) => !v)}
                    className="flex items-center gap-1 text-[11px] font-mono uppercase tracking-[0.12em] text-[#16a085]"
                  >
                    <span>Examples</span>
                    <span className={`transition-transform ${questionsOpen ? "rotate-180" : "rotate-0"}`}>
                      ↑
                    </span>
                  </button>
                </div>

                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend(input)}
                  placeholder="Query case evidence..."
                  className="w-full bg-transparent px-4 pb-3 pt-1 text-sm text-black dark:text-white outline-none"
                />
              </div>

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
      </div>
    </main>
  );
}