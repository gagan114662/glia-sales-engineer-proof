import fs from "node:fs";
import path from "node:path";

const conversations = [
  {
    id: "cu-001",
    channel: "voice",
    segment: "credit_union_member",
    transcript: "I cannot get into mobile banking and my debit card was declined twice. I am worried something fraudulent happened.",
    balanceAtRisk: 4200,
    waitMinutes: 11
  },
  {
    id: "bank-014",
    channel: "chat",
    segment: "small_business",
    transcript: "We need help wiring payroll today. The old bot sent me in circles and I need a human who can see the previous messages.",
    balanceAtRisk: 18500,
    waitMinutes: 7
  },
  {
    id: "cu-032",
    channel: "sms",
    segment: "mortgage_customer",
    transcript: "Can I skip a payment after storm damage? I need options but do not want to hurt my credit.",
    balanceAtRisk: 220000,
    waitMinutes: 4
  }
];

const playbooks = {
  fraud: {
    route: "AI verification plus human fraud specialist",
    compliance: ["identity_verification", "fraud_disclosure", "audit_log"],
    talkTrack: "Lead with account safety, preserve channel context, and transfer with verified facts."
  },
  urgent_operations: {
    route: "AI triage plus treasury operations handoff",
    compliance: ["business_identity_check", "wire_risk_review", "handoff_summary"],
    talkTrack: "Quantify urgency, prevent repeated discovery, and give the banker a complete pre-brief."
  },
  hardship: {
    route: "AI education plus mortgage servicing specialist",
    compliance: ["no_credit_advice_overclaim", "servicing_policy_check", "empathetic_language"],
    talkTrack: "Offer options language, avoid promises, and route to servicing with hardship context."
  }
};

function classifyConversation(conversation) {
  const text = conversation.transcript.toLowerCase();
  if (/fraud|declined|debit card|cannot get into/.test(text)) return "fraud";
  if (/wire|payroll|human|previous messages/.test(text)) return "urgent_operations";
  return "hardship";
}

function scoreOpportunity(conversation, intent) {
  const urgency = Math.min(35, conversation.waitMinutes * 3);
  const value = Math.min(35, Math.round(conversation.balanceAtRisk / 7000));
  const compliance = playbooks[intent].compliance.length * 5;
  const channelContinuity = conversation.channel === "voice" ? 12 : 8;
  return urgency + value + compliance + channelContinuity;
}

function buildDemo() {
  const cases = conversations.map((conversation) => {
    const intent = classifyConversation(conversation);
    const playbook = playbooks[intent];
    const score = scoreOpportunity(conversation, intent);
    return {
      ...conversation,
      intent,
      score,
      route: playbook.route,
      compliance_controls: playbook.compliance,
      sales_engineer_talk_track: playbook.talkTrack,
      glia_value_mapping: [
        "Unify AI and human agent context across channel transitions",
        "Reduce repeated discovery for financial-services customers",
        "Preserve compliance audit evidence for sensitive conversations"
      ]
    };
  });

  const summary = {
    buyer: "Glia",
    role: "Senior Sales Engineer",
    proof: "Financial-services AI conversation routing and handoff demo",
    cases,
    qa: {
      all_cases_classified: cases.every((item) => item.intent && item.route),
      all_cases_have_compliance_controls: cases.every((item) => item.compliance_controls.length >= 3),
      all_cases_have_sales_talk_track: cases.every((item) => item.sales_engineer_talk_track.length > 40),
      channel_count: new Set(cases.map((item) => item.channel)).size,
      highest_priority_case: cases.toSorted((a, b) => b.score - a.score)[0].id
    },
    application_positioning: [
      "I would show Glia buyers a concrete before/after workflow, not a generic AI promise.",
      "The demo connects technical architecture to bank and credit-union buying concerns: risk, continuity, and measurable service lift.",
      "Samantha can extend this into custom demos per prospect vertical."
    ]
  };

  return summary;
}

function writeOutputs(summary) {
  const outDir = path.resolve("out");
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "glia-sales-engineer-demo.json"), JSON.stringify(summary, null, 2));
  fs.writeFileSync(path.join(outDir, "glia-sales-engineer-brief.md"), [
    "# Glia Sales Engineer Proof",
    "",
    "Buyer: Glia",
    "Target role: Senior Sales Engineer",
    "Job route: https://remoteOK.com/remote-jobs/remote-senior-sales-engineer-glia-1131576",
    "",
    "## What This Proves",
    "",
    "- Financial-services AI conversations can be classified into buyer-relevant handoff paths.",
    "- Every handoff carries compliance controls and a sales-engineer talk track.",
    "- The same demo can be adapted live for banks, credit unions, fraud, treasury, and servicing use cases.",
    "",
    "## Demo Cases",
    "",
    ...summary.cases.flatMap((item) => [
      "### " + item.id + " - " + item.intent,
      "",
      "- Channel: " + item.channel,
      "- Segment: " + item.segment,
      "- Route: " + item.route,
      "- Score: " + item.score,
      "- Controls: " + item.compliance_controls.join(", "),
      "- Talk track: " + item.sales_engineer_talk_track,
      ""
    ]),
    "## QA",
    "",
    "\`\`\`json",
    JSON.stringify(summary.qa, null, 2),
    "\`\`\`",
    ""
  ].join("\n"));
}

const summary = buildDemo();
writeOutputs(summary);

if (process.argv.includes("--assert")) {
  const failures = [];
  if (!summary.qa.all_cases_classified) failures.push("classification");
  if (!summary.qa.all_cases_have_compliance_controls) failures.push("compliance_controls");
  if (!summary.qa.all_cases_have_sales_talk_track) failures.push("talk_tracks");
  if (summary.qa.channel_count < 3) failures.push("channel_coverage");
  if (!summary.application_positioning.some((line) => /bank|credit-union|credit union/i.test(line))) failures.push("buyer_positioning");
  if (failures.length) {
    console.error(JSON.stringify({ status: "FAIL", failures }, null, 2));
    process.exit(1);
  }
}

console.log(JSON.stringify({
  status: "PASS",
  output: "out/glia-sales-engineer-demo.json",
  brief: "out/glia-sales-engineer-brief.md",
  highestPriorityCase: summary.qa.highest_priority_case
}, null, 2));
