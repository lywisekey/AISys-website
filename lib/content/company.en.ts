import { Handshake, Layers, ScrollText, ShieldCheck, Target, UserCheck } from "lucide-react";
import type { Principle, TeamMember } from "./company.vi";

/**
 * AISys company information, English version. Keep in sync with company.vi.ts.
 */

export const stats = [
  { value: "2020", label: "Founded", note: "6 years of applied AI" },
  { value: "3", label: "In-house engineers", note: "CV, LLM, MLOps: you talk directly to the people writing the code" },
  { value: "5", label: "Production systems", note: "Running every day, not stuck at the demo stage" },
  { value: "24h", label: "Response time", note: "An engineer reads and replies, not a salesperson" },
];

export const principles: Principle[] = [
  {
    icon: Target,
    title: "A straight answer on feasibility",
    description: "The first session is for hearing the problem and looking at the data. If AI is not the right answer, we say so right away.",
  },
  {
    icon: Layers,
    title: "Real data, not demos",
    description:
      "The first version runs on your own data within 2–4 weeks, then runs alongside your existing process until the numbers are trustworthy.",
  },
  {
    icon: UserCheck,
    title: "Engineers answer, no middlemen",
    description: "The person advising you also designs and writes the code. No sales or account-manager layer in between.",
  },
  {
    icon: ShieldCheck,
    title: "Your data stays with you",
    description: "On-prem deployment when needed, tightly scoped permissions, every action logged and a human approval on high-risk steps.",
  },
  {
    icon: ScrollText,
    title: "Fixed cost, clear scope",
    description: "Scope, milestones and cost are agreed up front. No hidden extras.",
  },
  {
    icon: Handshake,
    title: "A complete handover",
    description: "Source code, documentation and runbooks belong to you. Ongoing maintenance if you want it.",
  },
];

export const team: TeamMember[] = [
  {
    name: "Dong Man",
    initials: "DM",
    role: "CTO",
    bio: "20 years designing and scaling software systems for enterprises and startups. At AISys, Dong Man owns the architecture: what runs on the edge, what runs on servers, and whether the system still holds up three years later.",
  },
  {
    name: "Ly Vu",
    initials: "LV",
    role: "Web-App Director",
    bio: "A full-stack engineer who takes products from idea to launch day. At AISys, Ly Vu builds the parts people actually touch: operations dashboards and the web and mobile apps that sit in front of the AI systems.",
  },
  {
    name: "Tien Hoang",
    initials: "TH",
    role: "Digital Transformation Advisor",
    bio: "Advises companies across industries on digital transformation, building on years of banking IT, the strictest environment for data and compliance. At AISys, Tien Hoang clarifies the constraints a client works under and how far AI can go within them.",
  },
];

export const fitCases = [
  {
    title: "You have image data nobody uses",
    description: "Camera feeds, photos, scans and video sitting idle on disk. We turn them into signals machines can read and act on.",
  },
  {
    title: "Your team is buried in repetitive work",
    description: "Data entry, reconciling documents, triaging requests, answering the same question every day: the work AI agents do best.",
  },
  {
    title: "You tried AI but it stalled at the demo",
    description: "It ran on a laptop but never made it into the real system. We take on integration, operations and handover.",
  },
  {
    title: "You need to move faster without hiring yet",
    description: "Our engineers join your team by the month: same repo, same sprints, and they step out once you have hired.",
  },
];

export const engagements = [
  {
    name: "Discovery & Proposal",
    meta: "1–2 weeks",
    points: [
      "Review your existing data and systems",
      "Assess feasibility and risk, including what cannot be done",
      "Proposed architecture + delivery plan",
      "A fixed quote for the next phase",
    ],
    cta: "Start discovery",
  },
  {
    name: "Fixed-scope project",
    meta: "Priced by scope",
    featured: true,
    points: [
      "Scope and milestones agreed up front",
      "Fixed cost, no hidden extras",
      "Integrated into the systems you already run",
      "Full handover of source code and documentation",
    ],
    cta: "Talk to an engineer",
  },
  {
    name: "Monthly engineers",
    meta: "Embedded in your team",
    points: [
      "CV / LLM / MLOps engineers working full-time for you",
      "Same repo and sprints as your in-house team",
      "Change direction week by week",
      "Minimum 3-month commitment",
    ],
    cta: "Discuss your needs",
  },
];

export const processSteps = [
  { title: "60-minute first session", description: "We hear the problem and look at the data you have. A straight answer on whether it can be done." },
  { title: "Proposal & quote", description: "Scope, milestones, fixed cost. Sent within 5 working days." },
  { title: "First working version", description: "2–4 weeks. Running on your real data, not a canned demo." },
  { title: "System integration", description: "Connected to your ERP, CRM, PLCs, data warehouse or the apps you already use." },
  { title: "Parallel run", description: "Runs alongside the old process until the numbers are enough for you to trust it." },
  { title: "Handover & support", description: "Source code, documentation, runbooks. A maintenance plan if you need one." },
];
