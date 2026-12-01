import { useEffect, useMemo, useRef, useState } from "react";

const CASE_SUBTITLE = "Forensic Assessment Interface";
const CASE_ID = "CASE-000912";
const INDEXED_RECORD_COUNT = 18920;
const KEY_ARTEFACT_COUNT = 18;
const SYSTEM_MODE = "Constrained Demo";
const MODEL_STATE = "Loaded";
const SUGGESTED_QUESTIONS = [
  "Give me an incident summary",
  "Who is the primary suspect?",
  "What evidence links the suspect?",
  "What devices were recovered?",
  "What is the likely intent?",
  "What is the verdict?",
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
    documentSections: [
      {
        heading: "Incident Overview",
        body: "At 06:14 on 14 March 2024, internal fraud-monitoring controls identified repeated overnight outbound transfers affecting two linked corporate accounts.",
      },
      {
        heading: "Initial Observations",
        body: "The transaction timing, repeated structure, and related authentication anomalies suggested a deliberate compromise rather than user error.",
      },
      {
        heading: "Immediate Action",
        body: "The accounts were escalated for containment review and associated device-trust events were preserved for investigation.",
      },
    ],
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
    table: {
      columns: ["Date", "Time", "Destination", "Amount", "Status"],
      rows: [
        ["08/03/2024", "02:14", "Cluster A", "£18,400", "Flagged"],
        ["10/03/2024", "02:41", "Cluster B", "£22,150", "Flagged"],
        ["11/03/2024", "03:09", "Cluster A", "£16,880", "Flagged"],
        ["12/03/2024", "02:58", "Cluster C", "£24,600", "Flagged"],
      ],
    },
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
    extraction: {
      device: "Samsung Galaxy S21",
      attribution: "Attributed to Marcus Voss",
      status: "Physical extraction completed",
      highlights: [
        "Deleted messaging residue recovered from application cache",
        "Call activity aligns with flagged transfer windows",
        "Temporary verification-code fragments found in screenshot cache",
        "Deleted note fragments contain threshold and bank references",
      ],
    },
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
  extraction: {
    device: "HP ProBook 450 G8",
    attribution: "Recovered from suspect address during arrest search",
    status: "Disk image acquired and reviewed",
    highlights: [
      "Browser cache contained banking portal session remnants",
      "Draft worksheet matched target account naming patterns",
      "VPN session history aligned with pre-event preparation windows",
      "Recent file activity indicated access to planning material shortly before fraud dates",
    ],
  },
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
    media: {
      location: "Eastside ATM, Cardiff",
      timestamp: "12/03/2024 03:22",
      frameNote:
        "A dark hatchback consistent with the registered suspect vehicle is visible within the ATM perimeter shortly after a flagged transfer sequence.",
    },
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
  media: {
    location: "Station Retail Unit, Cardiff",
    timestamp: "12/03/2024 03:41",
    frameNote:
      "Subject consistent with Marcus Voss enters premises carrying a small secondary handset shortly after ATM-area movement.",
  },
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
  timeline: [
    "01:42 - Vehicle departs registered overnight location",
    "02:06 - Vehicle enters banking district perimeter",
    "03:18 - Route aligns with Eastside ATM area",
    "03:37 - Movement recorded near station retail unit",
    "04:11 - Vehicle returns westbound toward residential zone",
  ],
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
    messages: [
      { sender: "Unknown-Alpha", time: "01:58", text: "Window opens after reset. Keep under the limit first." },
      { sender: "Marcus Voss", time: "02:01", text: "Understood. Test first, then clear once codes land." },
      { sender: "Unknown-Alpha", time: "02:47", text: "Clearance confirmed. Move before checks refresh." },
    ],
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
  documentSections: [
    {
      heading: "Recovered Fragment 1",
      body: "Northbridge prompt changed after second attempt - keep first pass low.",
    },
    {
      heading: "Recovered Fragment 2",
      body: "Threshold test under twenty keeps review away from first run.",
    },
    {
      heading: "Recovered Fragment 3",
      body: "Need secondary trusted before higher movement.",
    },
  ],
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
  timeline: [
    "01/03/2024 23:42 - VPN session established",
    "04/03/2024 00:18 - VPN session established",
    "07/03/2024 23:57 - VPN session established",
    "10/03/2024 01:31 - VPN session established",
  ],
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
  inventory: [
    "wallet_export_03.enc",
    "temp_hold_refs.csv",
    "bridge_notes.txt",
    "offload_keys.bin",
  ],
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
    timeline: [
      "Late January 2024 - reconnaissance activity inferred from deleted notes and target references.",
      "Early March 2024 - repeated VPN sessions and account preparation indicators observed.",
      "08-12 March 2024 - primary overnight transfer activity identified.",
      "12 March 2024 - suspect movement correlates with ATM and post-event retail location.",
      "14 March 2024 - bank escalation and formal incident recording.",
    ],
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
  documentSections: [
    {
      heading: "Cached Content",
      body: "One-time verification fragments were recovered from temporary browser storage and screenshot cache.",
    },
    {
      heading: "Behavioural Interpretation",
      body: "The storage pattern is consistent with short-term handling of live access codes during active account compromise.",
    },
  ],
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
  timeline: [
    "10/03/2024 22:18 - Device registration initiated",
    "10/03/2024 22:21 - Secondary factor confirmation recorded",
    "10/03/2024 22:22 - Device trust granted",
  ],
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
    email: {
      from: "fraud.monitoring@northbridgebank.internal",
      to: "security.ops@northbridgebank.internal",
      subject: "Escalation: overnight transaction clustering and trust-event anomalies",
      timestamp: "14/03/2024 06:42",
      body:
        "We are escalating repeated overnight transfer clusters affecting two linked corporate accounts. Associated device-trust events and authentication irregularities appear linked. Requesting immediate review and containment action.",
    },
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
    table: {
      columns: ["Time", "From", "To", "Duration", "Context"],
      rows: [
        ["02:03", "Burner-01", "Burner-02", "00:41", "Pre-transfer contact"],
        ["02:49", "Burner-02", "Burner-01", "01:02", "Mid-window contact"],
        ["03:35", "Burner-01", "Burner-02", "00:27", "Post-transfer contact"],
      ],
    },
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
    documentSections: [
      {
        heading: "Target Selection",
        body: "Worksheet identifies multiple business accounts with notes on approval timing and likely monitoring delays.",
      },
      {
        heading: "Security Prompt Notes",
        body: "References indicate observed threshold behaviour and likely friction points during verification.",
      },
      {
        heading: "Execution Notes",
        body: "Entries suggest staged testing before higher-value movement.",
      },
    ],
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
    inventory: [
      "1 x Samsung Galaxy S21",
      "1 x HP ProBook laptop",
      "1 x encrypted USB storage device",
      "4 x handwritten account-reference slips",
    ],
  },
};

const RESPONSE_LIBRARY = {
  summary: {
    mode: "briefing",
    answer:
      "CASE-000912 concerns a coordinated digital fraud operation involving unauthorised account access, timed transfer execution, and staged cash-out behaviour. The artefacts indicate a structured sequence of reconnaissance, access preparation, execution, and post-event handling rather than opportunistic misuse.",
    assessmentConfidence: {
      level: "High",
      rationale:
        "The top-ranked artefacts align consistently with the allegation and provide a coherent case narrative.",
      score: 91,
    },
    intent: "Case Briefing",
    relevance: [
      { artefactId: "ART-001", score: 96 },
      { artefactId: "ART-012", score: 92 },
      { artefactId: "ART-008", score: 88 },
      { artefactId: "ART-017", score: 84 },
    ],
    reasoning: [
      "The incident report establishes the initial fraud detection point.",
      "Timeline reconstruction links preparation, execution, and escalation phases.",
      "Communications indicate coordinated behaviour around execution windows.",
      "Planning artefacts suggest deliberate targeting and method development.",
    ],
    limitations: [
      "The summary is based on currently loaded artefacts rather than a full disclosure set.",
      "Some behavioural conclusions rely on correlation across multiple artefact types.",
      "The initial credential-compromise method is not fully established.",
    ],
    communicationThreat: { enabled: false },
    trace: [
      "Query classified as briefing_request",
      "Narrative artefacts prioritised",
      "Cross-source synthesis applied",
      "Briefing output generated",
    ],
    terminal: [
      "[INTENT] briefing_request",
      "[MODE] case_assessment_summary",
      "[OUTPUT] Briefing constructed",
    ],
  },

  suspect: {
    mode: "analysis",
    answer:
      "The primary suspect is Marcus Voss, a former external systems contractor. Attribution is based on converging evidence from seized devices, communications patterns, and location correlation rather than a single identifier.",
    assessmentConfidence: {
      level: "High",
      rationale:
        "Multiple independent artefact types support suspect attribution.",
      score: 89,
    },
    intent: "Suspect Identification",
    relevance: [
      { artefactId: "ART-003", score: 94 },
      { artefactId: "ART-005", score: 86 },
      { artefactId: "ART-007", score: 82 },
      { artefactId: "ART-016", score: 78 },
    ],
    reasoning: [
      "Device extraction links suspect to operational artefacts.",
      "CCTV and GPS data place the suspect near key locations.",
      "Call metadata supports coordinated behaviour.",
      "Attribution is strengthened through multi-source corroboration.",
    ],
    limitations: [
      "Attribution relies on combined artefact correlation rather than a single conclusive identifier.",
      "Location evidence is corroborative rather than continuous tracking.",
      "Communications are suggestive but not explicitly self-incriminating.",
    ],
    communicationThreat: {
      enabled: true,
      score: 78,
      rationale: "Call metadata indicates coordinated timing behaviour.",
      artefactIds: ["ART-016"],
    },
    trace: [
      "Query classified as suspect_identification",
      "Identity artefacts ranked",
      "Corroboration applied",
      "Response generated",
    ],
    terminal: [
      "[INTENT] suspect_identification",
      "[OUTPUT] Suspect identified",
    ],
  },

  evidence: {
    mode: "analysis",
    answer:
      "The evidential linkage is established through a combination of communications, device artefacts, authentication residue, and movement correlation. These collectively support planning, access, and execution phases.",
    assessmentConfidence: {
      level: "High",
      rationale:
        "Strong cross-domain corroboration supports evidential linkage.",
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
    reasoning: [
      "Device artefacts provide direct linkage to suspect-controlled systems.",
      "Communications indicate coordination and timing.",
      "Authentication artefacts show active account handling.",
      "Location data supports presence during offence windows.",
    ],
    limitations: [
      "Some links are strongest when interpreted collectively rather than individually.",
      "Credential acquisition method remains partially unresolved.",
      "Certain artefacts are circumstantial without supporting context.",
    ],
    communicationThreat: {
      enabled: true,
      score: 88,
      rationale: "Communications indicate coordinated execution.",
      artefactIds: ["ART-008"],
    },
    trace: [
      "Query classified as evidence_correlation",
      "Cross-domain matching",
      "Correlation applied",
      "Response generated",
    ],
    terminal: [
      "[INTENT] evidence_correlation",
      "[OUTPUT] Evidence correlation complete",
    ],
  },

  timeline: {
    mode: "analysis",
    answer:
      "The timeline indicates progression from reconnaissance to preparation, followed by execution and post-event activity. The sequence supports a staged operation rather than a single isolated act.",
    assessmentConfidence: {
      level: "Medium",
      rationale:
        "Timeline is well supported but partially inferred from multiple sources.",
      score: 78,
    },
    intent: "Timeline Reconstruction",
    relevance: [
      { artefactId: "ART-012", score: 93 },
      { artefactId: "ART-002", score: 88 },
      { artefactId: "ART-014", score: 84 },
      { artefactId: "ART-016", score: 76 },
    ],
    reasoning: [
      "Reconnaissance precedes execution.",
      "Device and authentication events align with preparation phase.",
      "Transactions cluster within defined windows.",
      "Movement follows execution events.",
    ],
    limitations: [
      "Timeline is reconstructed rather than continuous.",
      "Some sequencing is inferred from correlation.",
      "Minute-level precision is limited.",
    ],
    communicationThreat: { enabled: false },
    trace: [
      "Query classified as timeline_reconstruction",
      "Temporal artefacts prioritised",
      "Sequence built",
    ],
    terminal: [
      "[INTENT] timeline_reconstruction",
      "[OUTPUT] Timeline produced",
    ],
  },

  device: {
    mode: "analysis",
    answer:
      "Recovered devices include a Samsung S21, HP ProBook, and encrypted USB. Each contributes evidence relating to communications, access, execution, and storage of proceeds.",
    assessmentConfidence: {
      level: "High",
      rationale:
        "Device evidence is strongly supported by seizure and forensic extraction.",
      score: 87,
    },
    intent: "Device Recovery",
    relevance: [
      { artefactId: "ART-018", score: 95 },
      { artefactId: "ART-003", score: 92 },
      { artefactId: "ART-004", score: 89 },
      { artefactId: "ART-011", score: 83 },
    ],
    reasoning: [
      "Seizure records confirm device ownership.",
      "Mobile extraction links communications and access.",
      "Laptop artefacts show planning and execution support.",
      "USB indicates storage of proceeds or data.",
    ],
    limitations: [
      "Device evidence alone does not prove all offence stages.",
      "Some artefacts are partial or recovered fragments.",
      "Usage attribution depends on wider context.",
    ],
    communicationThreat: { enabled: false },
    trace: [
      "Query classified as device_recovery",
      "Artefacts merged",
      "Response generated",
    ],
    terminal: [
      "[INTENT] device_recovery",
      "[OUTPUT] Device summary returned",
    ],
  },

  intent: {
    mode: "analysis",
    answer:
      "The likely intent is deliberate financial gain through structured account compromise and repeated transfers, supported by planning and coordination indicators.",
    assessmentConfidence: {
      level: "High",
      rationale:
        "Planning and communications align strongly with intent indicators.",
      score: 90,
    },
    intent: "Intent Assessment",
    relevance: [
      { artefactId: "ART-017", score: 93 },
      { artefactId: "ART-008", score: 89 },
      { artefactId: "ART-010", score: 84 },
      { artefactId: "ART-015", score: 78 },
    ],
    reasoning: [
      "Planning documents indicate deliberate preparation.",
      "Communications support coordinated intent.",
      "VPN activity supports concealment behaviour.",
      "Financial patterns align with profit-driven motive.",
    ],
    limitations: [
      "Intent is inferred rather than explicitly stated.",
      "Alternative roles cannot be fully excluded.",
      "Communications require contextual interpretation.",
    ],
    communicationThreat: {
      enabled: true,
      score: 84,
      rationale: "Communications reinforce coordinated intent.",
      artefactIds: ["ART-008", "ART-015"],
    },
    trace: [
      "Query classified as intent_assessment",
      "Behavioural indicators aggregated",
      "Response generated",
    ],
    terminal: [
      "[INTENT] intent_assessment",
      "[OUTPUT] Intent assessment compiled",
    ],
  },

  support: {
    mode: "analysis",
    answer:
      "The evidential position strongly supports the allegation. Multiple independent artefact classes reinforce one another across planning, execution, coordination, and movement.",
    assessmentConfidence: {
      level: "High",
      rationale:
        "Cross-domain corroboration provides strong evidential alignment.",
      score: 95,
    },
    intent: "Verdict Assessment",
    verdict: {
      likelihood: "High",
      probability: 87,
      statement:
        "Based on the available artefacts, there is a high likelihood of involvement. This is an evidential assessment, not a legal determination.",
    },
    relevance: [
      { artefactId: "ART-002", score: 94 },
      { artefactId: "ART-003", score: 92 },
      { artefactId: "ART-008", score: 90 },
      { artefactId: "ART-007", score: 86 },
      { artefactId: "ART-017", score: 83 },
    ],
    reasoning: [
      "Financial records demonstrate structured execution.",
      "Device evidence links suspect to activity.",
      "Communications indicate coordination.",
      "Location data supports presence.",
    ],
    limitations: [
      "This is not a legal verdict.",
      "Some correlations are circumstantial.",
      "Communications are inferential rather than explicit admissions.",
    ],
    communicationThreat: {
      enabled: true,
      score: 82,
      rationale: "Communications materially support coordination.",
      artefactIds: ["ART-008", "ART-015", "ART-016"],
    },
    trace: [
      "Query classified as verdict_assessment",
      "Cross-domain evaluation applied",
      "Assessment generated",
    ],
    terminal: [
      "[INTENT] verdict_assessment",
      "[OUTPUT] Verdict generated",
    ],
  },

  communications: {
    mode: "analysis",
    answer:
      "Key communications include message logs, escalation emails, and call metadata, which together demonstrate coordination, timing, and escalation triggers.",
    assessmentConfidence: {
      level: "High",
      rationale:
        "Communications directly align with coordination patterns.",
      score: 88,
    },
    intent: "Communications Review",
    relevance: [
      { artefactId: "ART-008", score: 93 },
      { artefactId: "ART-015", score: 88 },
      { artefactId: "ART-016", score: 84 },
      { artefactId: "ART-003", score: 77 },
    ],
    reasoning: [
      "Messages show coordinated timing language.",
      "Call metadata supports structured communication bursts.",
      "Email confirms institutional detection.",
      "Communication aligns with execution phases.",
    ],
    limitations: [
      "No explicit confession is present.",
      "Language requires contextual interpretation.",
      "Meaning is strongest when combined with other evidence.",
    ],
    communicationThreat: {
      enabled: true,
      score: 86,
      rationale: "Communication patterns indicate coordination.",
      artefactIds: ["ART-008", "ART-015", "ART-016"],
    },
    trace: [
      "Query classified as communications_review",
      "Relevant artefacts isolated",
      "Assessment generated",
    ],
    terminal: [
      "[INTENT] communications_review",
      "[OUTPUT] Communications review complete",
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
    q.includes("is there enough evidence") ||
    q.includes("what is the verdict") ||
    q.includes("verdict") ||
    q.includes("is the person guilty") ||
    q.includes("is he guilty") ||
    q.includes("is she guilty") ||
    q.includes("is the suspect guilty") ||
    q.includes("is the accused guilty") ||
    q.includes("how likely is it true") ||
    q.includes("how likely is the allegation true")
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

function renderArtefactBody(artefact) {
  if (artefact.email) {
    return (
      <div className="rounded-xl bg-gray-50 dark:bg-[#101010] p-3 ring-1 ring-gray-200 dark:ring-gray-800">
        <div className="space-y-1 text-[11px] font-mono text-gray-700 dark:text-gray-300">
          <div><strong>From:</strong> {artefact.email.from}</div>
          <div><strong>To:</strong> {artefact.email.to}</div>
          <div><strong>Date:</strong> {artefact.email.timestamp}</div>
          <div><strong>Subject:</strong> {artefact.email.subject}</div>
        </div>
        <div className="mt-3 rounded-lg bg-white dark:bg-[#171717] p-3 text-sm text-gray-800 dark:text-gray-200 ring-1 ring-gray-200 dark:ring-gray-800">
          {artefact.email.body}
        </div>
      </div>
    );
  }

  if (artefact.messages) {
    return (
      <div className="space-y-2">
        {artefact.messages.map((msg, idx) => (
          <div
            key={`${artefact.id}-msg-${idx}`}
            className="rounded-xl bg-gray-50 dark:bg-[#101010] p-3 ring-1 ring-gray-200 dark:ring-gray-800"
          >
            <div className="text-[11px] font-mono text-gray-500 dark:text-gray-400">
              {msg.sender} · {msg.time}
            </div>
            <div className="mt-1 text-sm text-gray-800 dark:text-gray-200">{msg.text}</div>
          </div>
        ))}
      </div>
    );
  }

  if (artefact.table) {
    return (
      <div className="overflow-hidden rounded-xl ring-1 ring-gray-200 dark:ring-gray-800">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-xs">
            <thead className="bg-gray-100 dark:bg-[#101010] text-gray-700 dark:text-gray-300">
              <tr>
                {artefact.table.columns.map((col) => (
                  <th key={col} className="px-3 py-2 font-mono uppercase tracking-wide">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-[#171717] text-gray-800 dark:text-gray-200">
              {artefact.table.rows.map((row, idx) => (
                <tr key={`${artefact.id}-row-${idx}`} className="border-t border-gray-100 dark:border-gray-800">
                  {row.map((cell, cellIdx) => (
                    <td key={`${artefact.id}-cell-${idx}-${cellIdx}`} className="px-3 py-2">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (artefact.documentSections) {
    return (
      <div className="space-y-3">
        {artefact.documentSections.map((section, idx) => (
          <div
            key={`${artefact.id}-section-${idx}`}
            className="rounded-xl bg-gray-50 dark:bg-[#101010] p-3 ring-1 ring-gray-200 dark:ring-gray-800"
          >
            <div className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
              {section.heading}
            </div>
            <div className="mt-1 text-sm text-gray-800 dark:text-gray-200">{section.body}</div>
          </div>
        ))}
      </div>
    );
  }

  if (artefact.extraction) {
    return (
      <div className="rounded-xl bg-gray-50 dark:bg-[#101010] p-3 ring-1 ring-gray-200 dark:ring-gray-800">
        <div className="grid grid-cols-1 gap-2 text-[11px] font-mono text-gray-700 dark:text-gray-300">
          <div><strong>Device:</strong> {artefact.extraction.device}</div>
          <div><strong>Attribution:</strong> {artefact.extraction.attribution}</div>
          <div><strong>Status:</strong> {artefact.extraction.status}</div>
        </div>
        <div className="mt-3 space-y-2">
          {artefact.extraction.highlights.map((item, idx) => (
            <div key={`${artefact.id}-highlight-${idx}`} className="text-sm text-gray-800 dark:text-gray-200">
              • {item}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (artefact.media) {
    return (
      <div className="space-y-3">
        <div className="flex h-36 items-center justify-center rounded-xl bg-gradient-to-br from-gray-200 to-gray-300 dark:from-[#202020] dark:to-[#111111] ring-1 ring-gray-200 dark:ring-gray-800">
          <div className="text-center">
            <div className="text-xs font-mono uppercase tracking-[0.18em] text-gray-500 dark:text-gray-400">
              CCTV Frame Placeholder
            </div>
            <div className="mt-2 text-sm text-gray-700 dark:text-gray-300">
              {artefact.media.location}
            </div>
          </div>
        </div>
        <div className="rounded-xl bg-gray-50 dark:bg-[#101010] p-3 ring-1 ring-gray-200 dark:ring-gray-800">
          <div className="text-[11px] font-mono text-gray-500 dark:text-gray-400">
            {artefact.media.timestamp}
          </div>
          <div className="mt-1 text-sm text-gray-800 dark:text-gray-200">
            {artefact.media.frameNote}
          </div>
        </div>
      </div>
    );
  }

  if (artefact.timeline) {
    return (
      <div className="space-y-2">
        {artefact.timeline.map((item, idx) => (
          <div key={`${artefact.id}-timeline-${idx}`} className="flex items-start gap-3">
            <div className="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#16a085]/10 text-[10px] font-mono text-[#16a085]">
              {idx + 1}
            </div>
            <div className="rounded-xl bg-gray-50 dark:bg-[#101010] p-3 text-sm text-gray-800 dark:text-gray-200 ring-1 ring-gray-200 dark:ring-gray-800 flex-1">
              {item}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (artefact.inventory) {
    return (
      <div className="rounded-xl bg-gray-50 dark:bg-[#101010] p-3 ring-1 ring-gray-200 dark:ring-gray-800">
        <div className="space-y-2">
          {artefact.inventory.map((item, idx) => (
            <div key={`${artefact.id}-inventory-${idx}`} className="text-sm text-gray-800 dark:text-gray-200">
              • {item}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-gray-50 dark:bg-[#101010] p-3 text-sm text-gray-800 dark:text-gray-200 ring-1 ring-gray-200 dark:ring-gray-800">
      No structured preview available for this artefact.
    </div>
  );
}

function ArtefactViewer({ artefact, context, onClose }) {
  if (!artefact) return null;
  return (
    <div className="absolute inset-0 z-30 items-center justify-center bg-black/30 px-3 py-3 backdrop-blur-[2px] animate-[fadeIn_.18s_ease-out]"
      onClick={onClose}
      >
      <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-gray-300 dark:bg-gray-700" />

      <div className="flex w-full max-w-lg max-h-[78dvh] min-h-0 flex-col overflow-hidden rounded-2xl bg-white p-4 ring-1 ring-gray-200 shadow-md dark:bg-[#171717] dark:ring-gray-800"
      onClick={(e) => e.stopPropagation()}>
        <div className="shrink-0">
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
              className="shrink-0 rounded-lg bg-gray-100 px-2 py-1 text-xs text-gray-700 dark:bg-[#101010] dark:text-gray-300"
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

          {context && (
            <div className="mt-3 rounded-xl bg-white px-3 py-2 ring-1 ring-gray-200 dark:bg-[#171717] dark:ring-gray-800">
              <div className="text-[10px] font-mono uppercase text-gray-500 dark:text-gray-400">
                Used In Current Assessment
              </div>
              <div className="mt-1 text-[11px] font-mono text-gray-900 dark:text-gray-100">
                {context.intent} · {context.score}% relevance
              </div>
            </div>
          )}

          <div className="mt-3">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
              Summary
            </div>
            <p className="mt-1 text-sm text-gray-800 dark:text-gray-200">
              {artefact.summary}
            </p>
          </div>
        </div>

        <div className="mt-4 min-h-0 flex-1 overflow-y-auto pr-1">
          {renderArtefactBody(artefact)}
        </div>

        <div className="mt-4 shrink-0 rounded-xl bg-gray-50 px-3 py-3 ring-1 ring-gray-200 dark:bg-[#101010] dark:ring-gray-800">
          <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#16a085]">
            Forensic Relevance Note
          </div>
          <div className="mt-2 text-[11px] font-mono text-gray-700 dark:text-gray-300">
            {artefact.relevanceNote}
          </div>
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
                    onClick={() =>
                      onArtefactClick(artefact, {
                        intent: data.intent,
                        score: item.score,
                      })
                    }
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
            <div className="mt-3 rounded-xl bg-gray-50 dark:bg-[#101010] px-3 py-3 text-gray-800 dark:text-gray-200 ring-1 ring-gray-200 dark:ring-gray-800">
              <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#16a085]">
                Assessment Trace
              </div>

              <div className="mt-3">
                <div className="text-[11px] font-mono text-gray-500 dark:text-gray-400">Artefact Relevance</div>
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
               <div className="text-[11px] font-mono text-gray-500 dark:text-gray-400">Processing Steps</div>
               <ul className="mt-2 space-y-1.5 text-[11px] font-mono text-gray-700 dark:text-gray-300">
                  {data.trace.map((step) => (
                    <li key={step}>[{">"}] {step}</li>
                  ))}
                </ul>
              </div>

              <AnalysisTimeline steps={data.process} />
              
              <div className="mt-4 rounded-lg bg-white dark:bg-[#171717] px-3 py-2 text-[11px] font-mono text-gray-700 dark:text-gray-300 ring-1 ring-gray-200 dark:ring-gray-800">
                <div className="uppercase tracking-wide mb-1">Confidence Rationale</div>
                <div>{data.assessmentConfidence.rationale}</div>
              </div>

              {data.communicationThreat?.enabled && (
                <div className="mt-4 rounded-lg bg-white dark:bg-[#171717] px-3 py-2 text-[11px] font-mono text-gray-700 dark:text-gray-300 ring-1 ring-gray-200 dark:ring-gray-800">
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

function formatLogTime(date = new Date()) {
  return date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}
export default function MachineInvestigator() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [openAnalysisIndex, setOpenAnalysisIndex] = useState(null);
  const [selectedArtefact, setSelectedArtefact] = useState(null);
  const [selectedArtefactContext, setSelectedArtefactContext] = useState(null);
  const [terminalLogs, setTerminalLogs] = useState([
    `[${formatLogTime()}][INIT] ${CASE_ID} package mounted`,
    `[${formatLogTime()}][INDEX] ${INDEXED_RECORD_COUNT} indexed records loaded`,
    `[${formatLogTime()}][ARTEFACTS] ${KEY_ARTEFACT_COUNT} key artefacts surfaced`,
    `[${formatLogTime()}][MODE] ${SYSTEM_MODE.toLowerCase().replace(/\s+/g, "_")} enabled`,
    `[${formatLogTime()}][READY] Awaiting analyst query`,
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
    const steps = buildAnalysisSteps(result);

    setIsAnalysing(true);
    await runAnalysisAnimation(steps, setAnalysisSteps, setActiveStepIndex);
    setIsAnalysing(false);

    let assistantMessage;
    let newLogs = [`[${formatLogTime()}][QUERY] ${trimmed}`];

    if (result.type === "greeting") {
      assistantMessage = {
        role: "assistant",
        type: "greeting",
        text: result.text,
        process: steps,
      };
      
      newLogs = [
        ...newLogs,
        `[${formatLogTime()}] [MODEL] session_context_loaded`,
        `[${formatLogTime()}] [INTENT] greeting_detected`,
        `[${formatLogTime()}] [OUTPUT] session_message_returned`,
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
        `[${formatLogTime()}][MODEL] constrained_case_reasoning_engine`,
        `[${formatLogTime()}][RETRIEVAL] indexed_artefact_search_complete`,
        ...result.data.terminal,
        `[${formatLogTime()}][CONFIDENCE] evidential_alignment_review_complete`,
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
        `[${formatLogTime()}][MODEL] constrained_case_reasoning_engine`,
        `[${formatLogTime()}][WARN] unsupported_or_unclear_query`,
        `[${formatLogTime()}][OUTPUT] admin_referral_returned`,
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
        @keyframes fadeIn {
          0% {
           opacity: 0; 
          }
          100% {
            opacity: 1; 
          }
        }
      `}</style>

      <div className="mx-auto flex h-[100dvh] max-w-lg flex-col overflow-hidden relative">
        <AnalysisOverlay
          visible={isAnalysing}
          steps={analysisSteps}
          activeStepIndex={activeStepIndex}
        />
        <header className="shrink-0 border-b border-gray-300 bg-[#efeee8]/92 px-4 pt-3 pb-3 backdrop-blur dark:border-gray-800 dark:bg-[#121212]/92">
          <a
            href="/#work"
            className="mb-3 inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wide text-gray-600 hover:text-[#16a085] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16a085] dark:text-gray-400"
          >
            <span aria-hidden="true">&larr;</span> Back to portfolio
          </a>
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
                </div>
              </div>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <MetaPill label="Indexed Records" value={String(INDEXED_RECORD_COUNT)} />
            <MetaPill label="Key Artefacts" value={String(KEY_ARTEFACT_COUNT)} />
            <MetaPill label="System Mode" value={SYSTEM_MODE} />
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
                  onArtefactClick={(artefact, context) => {
                    setSelectedArtefact(artefact);
                    setSelectedArtefactContext(context);
                  }}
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
          <div className="space-y-2">
            <div className="flex items-center justify-between px-1">
              <button
                onClick={() => setTerminalOpen((v) => !v)}
                className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#16a085]"
              >
                {terminalOpen ? "Hide LLM Reasoning Log" : "View LLM Reasoning Log"}
              </button>
            </div>

            {terminalOpen && (
              <div
                ref={terminalRef}
                className="max-h-20 overflow-y-auto rounded-xl bg-gray-50 dark:bg-[#101010] px-3 py-2 text-[10px] font-mono text-gray-700 dark:text-gray-300 ring-1 ring-gray-200 dark:ring-gray-800"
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
                    <span>Suggested Analyst Prompts</span>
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
                  placeholder="Ask about the case file..."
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
        {selectedArtefact && (
          <ArtefactViewer
            artefact={selectedArtefact}
            context={selectedArtefactContext}
            onClose={() => {
              setSelectedArtefact(null);
              setSelectedArtefactContext(null);
            }}
          />
        )}
      </div>
    </main>
  );
}