export const plans = [
  {
    name: "Starter",
    monthly: 29,
    yearly: 24,
    desc: "For traders exploring automation.",
    features: ["1 active strategy", "1 exchange connection", "Email support", "Basic analytics", "Mobile app access"],
    cta: "Start free trial",
  },
  {
    name: "Pro",
    monthly: 89,
    yearly: 74,
    desc: "For active multi-strategy traders.",
    features: ["10 active strategies", "All exchanges", "Priority support", "Advanced analytics", "API access", "Custom alerts", "Backtesting suite"],
    cta: "Start free trial",
    popular: true,
  },
  {
    name: "Enterprise",
    monthly: 249,
    yearly: 209,
    desc: "For funds and prop desks.",
    features: ["Unlimited strategies", "Dedicated infrastructure", "24/7 SLA support", "Custom integrations", "White-glove onboarding", "Dedicated account manager", "Audit log exports"],
    cta: "Contact sales",
  },
];

export const compare = [
  { group: "Strategies", rows: [
    ["Active strategies", "1", "10", "Unlimited"],
    ["Backtesting", true, true, true],
    ["Custom parameters", false, true, true],
    ["Strategy cloning", false, true, true],
  ]},
  { group: "Exchanges", rows: [
    ["Connections", "1", "All", "All + custom"],
    ["Read-only API", true, true, true],
    ["Multi-account", false, true, true],
  ]},
  { group: "Support", rows: [
    ["Email support", true, true, true],
    ["Priority support", false, true, true],
    ["24/7 SLA", false, false, true],
    ["Dedicated CSM", false, false, true],
  ]},
  { group: "Platform", rows: [
    ["Mobile app", true, true, true],
    ["Advanced analytics", false, true, true],
    ["API access", false, true, true],
    ["Audit log export", false, false, true],
  ]},
];

export const faqs = [
  { q: "Can I cancel anytime?", a: "Yes. All plans are month-to-month with no lock-in. Cancel from your dashboard at any time." },
  { q: "Do you charge performance fees?", a: "No. We charge a flat subscription only. Your trading profits are 100% yours." },
  { q: "Is my exchange account safe?", a: "We only require read & trade API permissions — never withdrawal. Keys are encrypted at rest with AES-256." },
  { q: "What happens after the free trial?", a: "Your subscription begins automatically. We'll email you 3 days before to remind you. Cancel anytime to avoid the charge." },
  { q: "Do you offer refunds?", a: "Yes — every plan includes a 14-day money-back window if you're not satisfied." },
  { q: "Can I upgrade or downgrade later?", a: "Absolutely. Plan changes take effect immediately and we prorate the difference." },
];
