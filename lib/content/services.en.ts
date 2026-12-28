import type { ProductSlug } from "@/lib/site";
import type { Pillar } from "./services.vi";

/**
 * Detailed content for the four solutions (matches `products` in lib/site.ts), English version.
 * Keep in sync with services.vi.ts: same slugs, order and structure.
 */

export const pillars: Pillar[] = [
  /* ───────────────────── Enterprise AI Agents ───────────────────── */
  {
    slug: "ai-agents",
    summary:
      "Hand off work in plain words, approve what matters. Agents run on a schedule or on events, plug into the systems you already use and log every run.",
    sceneTitle: "An invoice goes from the inbox to the expense ledger, with a human sign-off",
    headline: "Enterprise AI agent development: agents that work inside your systems",
    intro:
      "AISys builds and deploys custom AI agents for businesses on the Nexa platform. Each agent has its own instructions, model, tools and budget. Your staff hand off work in plain language, approve the actions that matter, and let agents run on a schedule or when events arrive. Agents connect to the systems you already use, access is tightly scoped, and every run records who asked, which model ran, what it cost and what came out.",
    cta: "Discuss a process to automate",
    ctaNote: "Describe the process that takes the most effort today. We build a trial agent on your real data so you can judge it before deciding.",
    includes: ["Nexa platform", "Agents & Agent Builder", "Workflows & Routines", "Knowledge base (RAG)", "Document & Vision Agents", "Chat channels: Slack, Teams, Zalo…"],
    problems: [
      {
        title: "Staff lose hours to the same repetitive work every day",
        answer:
          "Hand research, summarising, drafting and data entry to an agent. Routines run on a schedule, such as an 8 a.m. briefing or a weekly report, and results land straight in the Inbox.",
      },
      {
        title: "Answering the same questions every day",
        answer:
          "The agent answers from your company knowledge base and cites a source for every answer. Questions it cannot answer show up under Knowledge gaps so you can add the missing documents.",
      },
      {
        title: "Worried AI will send emails, push code or write bad data on its own",
        answer:
          "Any action with outside effects goes through an approval step. The owner gets the request in their Inbox, can edit the content, then Approve, Reject, or Reject with feedback so the agent tries again.",
      },
      {
        title: "Multi-step processes that span several systems",
        answer:
          "Draw the workflow on a canvas: a trigger, AI steps, branches, a wait for human approval, then write to Sheets or post to Teams. Test the draft before you publish it.",
      },
      {
        title: "AI costs are hard to control",
        answer:
          "Each agent has a monthly budget, a cap on steps per run and loop protection. The Activity page shows cost per run, per agent and per model.",
      },
      {
        title: "Documents and images nobody makes use of",
        answer:
          "The Document Agent turns invoices, COAs and contracts into structured data for your ERP. The Vision Agent reads camera images and video to spot defects, then pushes results into your operational systems.",
      },
    ],
    capabilities: [
      {
        title: "Versioned agents",
        description:
          "Each agent bundles instructions, a model with a fallback model, a toolset and spending limits. Edit a draft, test it in the Test panel, then Publish; roll back to an earlier version at any time.",
      },
      {
        title: "Agent Builder & templates",
        description: "Describe what you need in words and Agent Builder sets up the agent. Or start from a template, or import an agent from a YAML file.",
      },
      {
        title: "Drag-and-drop workflows",
        description:
          "13 trigger types (manual, schedule, event…) plus AI steps, branches, loops, approval waits, data processing, Python/JS code, and connectors for Gmail, Drive, Sheets, Outlook, Excel and Teams.",
      },
      {
        title: "Scheduled and event-driven routines",
        description:
          "Run an agent every 15 minutes, hourly, daily, on weekdays only or on a cron expression, in its own time zone. Trigger it with webhooks from GitHub, HubSpot, Zendesk and other systems.",
      },
      {
        title: "A knowledge base with citations",
        description:
          "Upload documents, preview how they are split, then index them for search. The agent answers with citations. Add data tables agents can read and write, skills that standardise how work is done, and standing context.",
      },
      {
        title: "180+ integrations via MCP",
        description:
          "Google, Microsoft, Slack, GitHub, Notion, Odoo, PostgreSQL… and your own MCP servers. API keys are stored encrypted in the Vault and never shown again.",
      },
      {
        title: "Agents on every channel",
        description: "Telegram, Slack, Microsoft Teams, Google Chat, WhatsApp, email, SMS, Zalo, a website widget, a hosted page, a public API, and voice calls with the agent.",
      },
      {
        title: "Approvals, control & audit",
        description:
          "Three approval modes per conversation, organisation-wide approval rules, mandatory two-factor authentication, role- and department-based access, an activity log and data retention policies.",
      },
      {
        title: "Quality evaluation",
        description: "Sample question sets (Datasets) for running Evals, so you can compare quality between agent versions before rolling one out.",
      },
    ],
    value: [
      "Repetitive work runs on a schedule; people only approve the results",
      "Risky actions always have a human approver and an audit trail",
      "AI spend visible down to each run and each agent",
    ],
    approach: [
      { title: "Pick the process", description: "Identify the process most worth automating, the data the agent may use and who is responsible for approvals." },
      { title: "Build the agent", description: "Configure the agent, knowledge base and integrations on Nexa; trial it on real data for 2–4 weeks." },
      { title: "Go live", description: "Publish agents, workflows and routines; open them to staff via the web, the Mac app or the chat tools they already use." },
      { title: "Monitor & tune", description: "Track completion rate, cost and knowledge gaps; run Evals before every new version." },
    ],
    tech: [
      { group: "Models", items: ["Claude", "GPT / Codex", "Gemini", "Fallback models"] },
      { group: "Knowledge", items: ["RAG", "Embedding", "PyMuPDF", "LlamaParse", "Docling"] },
      { group: "Protocols", items: ["MCP", "A2A", "Webhook", "REST API", "WebSocket"] },
      { group: "Integrations", items: ["Google Workspace", "Microsoft 365", "Slack", "GitHub", "Odoo", "Zalo"] },
      { group: "Operations", items: ["Code sandbox", "Vault", "2FA", "Audit log", "Budgets"] },
    ],
    faq: [
      {
        q: "How is Nexa different from using ChatGPT or Claude directly?",
        a: "Nexa is a platform for the whole organisation: agents are configured and versioned centrally, connected to internal systems via MCP, run on schedules or events, and come with approvals, permissions, budgets and logs. You still use models like Claude, GPT or Gemini, including accounts you already have.",
      },
      {
        q: "How do you stop an agent from doing the wrong thing on its own?",
        a: "Any tool can be set to require approval. Users choose an approval mode per conversation, and admins set organisation-wide rules. Actions like sending email, pushing code or writing data wait for a human in the Inbox.",
      },
      {
        q: "Can agents answer from our internal documents?",
        a: "Yes. Documents go into a permission-controlled knowledge base and the agent answers with source citations. Questions the documents cannot answer are collected under Knowledge gaps so your team can fill them in.",
      },
      {
        q: "Where do staff use the agents?",
        a: "On the web, in the Mac app (with notifications when an approval is needed) or right inside Slack, Teams, Telegram, Zalo and email. Agents can also be embedded as a website widget or called via the API.",
      },
      {
        q: "What do we need to get started?",
        a: "A specific process, someone to own approvals and access to the systems involved. AISys handles agent configuration, integrations and the evaluation set; your team is then trained to run it themselves.",
      },
      // TO CONFIRM: case study thật (khách hàng được phép nêu tên hoặc ẩn danh, quy trình, số liệu trước/sau) cho từ khoá "enterprise AI agent development" và cho use case hoá đơn; repo chưa có nên chưa viết case study.
      {
        q: "How does an AI invoice processing agent with human approval work?",
        a: "Here is an example workflow on Nexa. A new invoice email triggers it, the Document Agent reads the invoice and turns it into structured data, and the workflow waits for your accounting owner to approve it in their Inbox, where they can edit, approve or reject. After approval the row is written to Google Sheets, Teams is notified and the run is logged with its cost. The simulation at the top of this page shows this flow with sample data.",
      },
      // TO CONFIRM: từ khoá "AI agent development company Europe GDPR" — AISys có phục vụ khách hàng châu Âu không; có DPA, nơi lưu và xử lý dữ liệu, danh sách bên xử lý phụ (nhà cung cấp model), bằng chứng GDPR/EU AI Act nào không. Repo không có nên câu trả lời chỉ liệt kê các kiểm soát đã mô tả trên trang, chưa nhắc "Europe".
      {
        q: "What do your AI agents offer for GDPR and EU AI Act reviews?",
        a: "Controls you can point to in your own assessment: human approval for actions with outside effects, role- and department-based access, mandatory two-factor authentication, an activity log, data retention policies, and on-prem deployment when needed. These are technical controls, not a GDPR or EU AI Act compliance certification or legal advice; your legal team decides what applies to your use case.",
      },
    ],
  },

  /* ───────────────────── Software Factory ───────────────────── */
  {
    slug: "software-factory",
    summary:
      "Agents carry most of the workload, engineers own the quality. From requirements and design to code, testing and deployment, right in your repo.",
    sceneTitle: "A feature goes from request to staging",
    headline: "An AI software factory: a team of AI agents that builds your software",
    intro:
      "Software Factory is our AI software factory development service, and the same factory is behind everything AISys builds as an AI software development company. Every project gets a team of AI agents organised like a real software company: a CTO coordinates, a BA writes requirements, a Designer builds the interface, Backend and Frontend write the code, QA tests, a Reviewer checks code and security, and DevOps deploys. Agents work directly in the project's GitHub repo, and every piece of work is a numbered task with comments and evidence. AISys engineers set the goals, approve key decisions and own final quality.",
    cta: "Talk to an engineer",
    ctaNote: "Describe the product or system you need. We set up the agent team and run a first batch of work so you can see the speed and quality before committing.",
    includes: ["Role-based AI agent team", "Software development", "Automated QA & review", "Cloud & DevOps", "Architecture consulting"],
    problems: [
      {
        title: "You need a product fast but lack the people",
        answer:
          "A full-role agent team works in parallel and around the clock: requirements, design, code, testing and deployment. AISys engineers keep direction and sign off each batch of work.",
      },
      {
        title: "Slow delivery, and every release is a risk",
        answer:
          "Every change goes through the same line: the Reviewer checks code and security, QA runs end-to-end tests on staging, DevOps deploys and re-checks. Releases stop being events.",
      },
      {
        title: "No real idea where the project stands",
        answer:
          "All work is a task with an ID, status, owner and comment history. The dashboard shows which agent is doing what, the success rate and the cost in real time.",
      },
      {
        title: "Worried AI writes low-quality or unmaintainable code",
        answer:
          "Agent code goes through review, automated tests and UI checks with screenshots attached. Design and architecture conventions are written down in the repo for every agent to follow.",
      },
      {
        title: "Core applications too old to change safely",
        answer: "Map the system, separate out the business logic and modernise piece by piece so the service keeps running while it is replaced.",
      },
      {
        title: "You have a dev team and want AI to speed it up",
        answer:
          "The agent team works in the same repo and tools as your people: picking up tasks, opening pull requests and waiting for your reviewers. You keep the decisions; agents carry the workload.",
      },
    ],
    capabilities: [
      {
        title: "An agent team with an org chart",
        description:
          "CTO, BA, Designer, Backend, Frontend, QA, Reviewer, DevOps and Content, each role on a suitable model. Work is assigned top-down and reported back up, like a real team.",
      },
      {
        title: "Tasks, comments & handoffs",
        description:
          "Large pieces of work are split into numbered subtasks. Agents comment on progress, hand work to each other and ask a human when a decision is needed. Everything is searchable in the project's shared memory.",
      },
      {
        title: "Working directly in GitHub",
        description:
          "Agents clone the repo, work in an isolated environment per task, open pull requests and take review. Access is per project and can be revoked at any time.",
      },
      {
        title: "Automated QA & review",
        description:
          "End-to-end tests in a real browser, UI checks with screenshots, and code and security review before merge. Results are saved as artifacts attached to each task.",
      },
      {
        title: "Routines & operations",
        description: "Recurring jobs like server checks, clean-ups or reports go to a DevOps agent on a schedule, with a named owner for every routine.",
      },
      {
        title: "Budgets, approvals & audit",
        description:
          "Budgets per agent and per project, and an approval queue for key decisions. Every action, run and cost is logged and can be exported to CSV.",
      },
      {
        title: "Connected to your team's tools",
        description: "GitHub, Jira, Linear, Notion, Slack, Google Workspace, Cloudflare and many more via plugins, plus skills that standardise how work is done.",
      },
      {
        title: "Cloud & DevOps",
        description: "Migration, infrastructure as code, CI/CD, containers and Kubernetes sized to the team that will run them.",
      },
      {
        title: "Architecture & roadmap consulting",
        description:
          "Assess your existing systems, choose the architecture and turn the technology roadmap into batches of work that the agent team and your team deliver together.",
      },
    ],
    value: [
      "Working software after every batch, not a prototype",
      "Every change reviewed, tested and backed by evidence",
      "Progress and cost visible in real time",
    ],
    approach: [
      { title: "Define", description: "Agree goals, scope and acceptance criteria; the BA agent turns them into requirements and design documents." },
      { title: "Assemble the team", description: "Configure the agent team, connect the repo and tools, set budgets and the points that need human approval." },
      { title: "Build", description: "Agents work tasks in parallel; each batch goes through review, QA and a staging deploy for you to see." },
      { title: "Hand over", description: "Production release, documentation, operational routines; your team takes over the repo or keeps the agent team going." },
    ],
    tech: [
      { group: "Agents", items: ["Claude Code", "Claude Opus", "Claude Sonnet", "Multi-role", "Skills"] },
      { group: "Testing", items: ["Playwright", "E2E", "Code review", "Visual QA"] },
      { group: "Frameworks", items: ["React", "Next.js", "Node.js", ".NET", "Spring", "Laravel"] },
      { group: "Cloud & DevOps", items: ["GitHub", "Docker", "Kubernetes", "Cloudflare", "AWS", "Terraform"] },
      { group: "Tools", items: ["Jira", "Linear", "Notion", "Slack", "Google Workspace"] },
    ],
    faq: [
      {
        q: "What is an AI software factory?",
        a: "A way of building software where a team of AI agents with distinct roles does most of the production work, while people set the goals and accept the result. At AISys, agents such as CTO, BA, Backend, Frontend, QA, Reviewer and DevOps work in your GitHub repo, every piece of work is a numbered task with comments and evidence, and AISys engineers approve key decisions and sign off each batch.",
      },
      {
        q: "Can AI agents replace developers?",
        a: "Not entirely, and we don't sell that. Agents do most of the volume: writing code, testing, reviewing, deploying. AISys engineers set the goals, make architecture decisions, approve key changes and are accountable for the quality of what we deliver.",
      },
      {
        q: "Who owns the code the agents write?",
        a: "You do. Agents work in the project's GitHub repo, and every commit and pull request lives there. At handover you have all the source code, documentation and change history.",
      },
      {
        q: "How do you control the quality of AI-written code?",
        a: "Every change goes through the Reviewer agent (code and security), automated tests and end-to-end QA in a real browser, with screenshots as evidence. Design and architecture conventions are documented in the repo, and AISys engineers sign off each batch of work.",
      },
      {
        q: "How is pricing worked out?",
        a: "We quote by scope after a discovery step. AI model costs are tracked per agent and per project with budget caps, so there are no surprise charges.",
      },
      // TO CONFIRM: từ khoá "AI coding agents with human review for existing codebase" nên có bài kinh nghiệm thực tế (dự án nào, vấn đề gặp phải, kết quả); repo chưa có câu chuyện thật nên chưa viết bài.
      {
        q: "Can AI coding agents work on an existing codebase with human review?",
        a: "Yes. First, agents read the repo and write up its architecture and conventions as documents in the repo. From then on every task follows those conventions, and every change goes through a pull request for your team to review as usual.",
      },
    ],
  },

  /* ───────────────────── AI Security ───────────────────── */
  {
    slug: "ai-security",
    summary:
      "AI runs the tools, engineers approve every risky command. Each vulnerability comes with real evidence and reproduction steps, strictly within the scope you authorise.",
    sceneTitle: "One assessment: block the wrong commands, approve the risky ones, produce evidence",
    headline: "AI penetration testing services and LLM red teaming, with a human overseeing every step",
    intro:
      "AISys provides AI penetration testing services and an LLM red teaming service for chatbots, agents and RAG systems (AI agent security testing before launch, with OWASP LLM Top 10 testing for risks such as Prompt Injection and data leakage), plus security testing of web apps, APIs and infrastructure, all on the Hydra platform using AI under human supervision. You describe the target and the authorised scope; the AI plans, runs tools, verifies vulnerabilities and stores evidence for the report. AISys engineers approve every risky command before it runs. The same team also red-teams your chatbots and agents before they go live.",
    // TO CONFIRM: từ khoá "EU AI Act security testing" cần xác nhận AISys có làm kiểm thử/đối chiếu theo EU AI Act không (phạm vi, báo cáo, ai chịu trách nhiệm pháp lý). Repo không có thông tin này nên trang chỉ nhắc "EU AI Act" ở FAQ nói rõ red teaming KHÔNG phải chứng nhận tuân thủ.
    cta: "Discuss your testing scope",
    ctaNote: "Tell us which systems need testing and what scope is authorised. Every engagement starts with written permission and clear rules.",
    includes: ["Hydra platform", "Web & API pentesting", "Deep Assessment", "Scheduled scans", "AI red-teaming", "Reports & retesting"],
    problems: [
      {
        title: "You don't know what your systems expose to the internet",
        answer:
          "Reconnaissance and attack-surface scanning: subdomains, ports, services, endpoints. Everything goes into an asset inventory for tracking and further testing.",
      },
      {
        title: "You need a thorough test of an application before launch",
        answer:
          "A Deep Assessment runs continuously for hours: the AI breaks the objective into prioritised testing directions, checks each acceptance criterion and finishes with a consolidated report.",
      },
      {
        title: "Worried about access control: can user A see user B's data?",
        answer:
          "Configure several role-based test accounts (admin, user A, user B) so the AI can compare access. Credentials are encrypted with AES-256-GCM and never shown again.",
      },
      {
        title: "Pentest reports that are just alert lists with no evidence",
        answer:
          "Each vulnerability comes with raw evidence from the tool run, reproduction steps, impact and remediation advice. Vulnerabilities with the same root cause are merged into one case.",
      },
      {
        title: "You fixed it, but aren't sure it's gone",
        answer: "One-click retest: the system reopens that exact vulnerability, runs it again and saves fresh evidence snapshots to the history for comparison.",
      },
      {
        title: "About to put a chatbot or agent into production",
        answer: "Controlled red-teaming: Prompt Injection, jailbreaks, data leakage via RAG and tool misuse, then layered guardrails before go-live.",
      },
    ],
    capabilities: [
      {
        title: "Web, API & infrastructure pentesting",
        description:
          "Specialised roles for each kind of target: web applications, frameworks (Laravel, Spring, Django…), REST/GraphQL and JWT, AWS/Azure/GCP cloud, Docker and Kubernetes.",
      },
      {
        title: "Automated Deep Assessment",
        description:
          "The AI plans, runs up to 16 workers in parallel, records observed facts and checks them against an acceptance-criteria matrix. You can send extra guidance or add testing directions while it runs.",
      },
      {
        title: "A human approves every risky command",
        description:
          "The Tool Guard layer hard-blocks forbidden commands, such as deleting data or scanning out of scope. Everything else goes through approval by a human or a review agent; the approver can edit parameters before letting it run.",
      },
      {
        title: "Rate & impact control",
        description: "Three intensity levels (2, 5 or 20 requests/second), a dedicated egress proxy and clear scope limits, so testing doesn't disrupt live systems.",
      },
      {
        title: "Asset & attack-surface management",
        description:
          "A normalised asset inventory: domains, IPs, services, ports, endpoints. Look up internet-wide data via Shodan, FOFA and ZoomEye, and scan the attack surface on a schedule.",
      },
      {
        title: "Scheduled batch scans",
        description: "Run the same test across a long list of targets on a recurring schedule. Every vulnerability found is tied to the scan that found it.",
      },
      {
        title: "Vulnerability management & reporting",
        description:
          "Filter by severity, status, host or scan; group by root cause; export Word or Markdown reports with an evidence-provenance diagram.",
      },
      {
        title: "Red-teaming AI applications",
        description:
          "Test chatbots, agents and RAG systems against Prompt Injection, data leakage and out-of-scope actions; guardrails for inputs, context and outputs.",
      },
      {
        title: "Full audit trail",
        description:
          "Every tool call records its parameters, result, timing and status. Approval and rejection history is kept, with per-project access for each client.",
      },
    ],
    value: [
      "Every vulnerability comes with evidence and reproduction steps",
      "No risky command runs without a human approver",
      "Repeatable testing: on a schedule, and retested after fixes",
    ],
    approach: [
      { title: "Authorisation & scope", description: "Agree written permission, targets, scope, test accounts and what must never be done." },
      { title: "Reconnaissance", description: "Gather information, build the asset inventory and map the attack surface." },
      { title: "Test & verify", description: "Deep Assessment combined with manual checks by engineers; every vulnerability must have real evidence." },
      { title: "Report & retest", description: "Deliver a prioritised report, support remediation and retest to confirm the fix." },
    ],
    tech: [
      { group: "Testing", items: ["Web", "REST / GraphQL", "JWT", "OWASP", "CWE"] },
      { group: "Infrastructure", items: ["AWS", "Azure", "GCP", "Docker", "Kubernetes"] },
      { group: "Recon", items: ["Shodan", "FOFA", "ZoomEye", "ASM Scan"] },
      { group: "AI", items: ["Multi-agent", "MCP", "LLM red-teaming", "OWASP Top 10 for LLM"] },
      { group: "Controls", items: ["Tool Guard", "Human-in-the-loop", "RBAC", "AES-256-GCM", "Audit log"] },
    ],
    faq: [
      {
        q: "What is LLM red teaming?",
        a: "LLM red teaming is a controlled attack on your chatbot, agent or RAG system before users reach it. AISys tests for Prompt Injection, jailbreaks, data leakage through RAG and tool misuse, following the OWASP Top 10 for LLM. Engineers approve every risky command, and each finding comes with evidence and reproduction steps.",
      },
      {
        q: "Is AI-driven testing safe for live systems?",
        a: "Within clear limits. Forbidden commands (deleting data, out-of-scope scanning, DoS) are blocked automatically before they run. Everything else must be approved by an engineer. Request rates can be kept low, and we prefer a staging environment with dedicated test accounts.",
      },
      {
        q: "Can AI replace a pentester?",
        a: "No, and that's not what we do. AI gives broader and faster coverage: reconnaissance, many directions in parallel, evidence capture. AISys engineers steer the work, approve commands, verify vulnerabilities and are accountable for the final report.",
      },
      {
        q: "What do we need to prepare before testing?",
        a: "Written authorisation, the list of targets and scope, two test accounts if the app has a login (to test access control), and the actions that are off limits. A staging environment is the best option.",
      },
      {
        q: "What does the delivered report include?",
        a: "For each vulnerability: severity, description, preconditions, impact, raw evidence, reproduction steps and remediation advice, exported to Word or Markdown. Reports contain sensitive information, so they go only to the people responsible.",
      },
      {
        q: "What risks do AI applications have that regular software doesn't?",
        a: "Beyond ordinary software risks, AI applications can be manipulated through Prompt Injection, leak data from a RAG document store, or take out-of-scope actions when given tool access. Each layer needs its own testing and guardrails.",
      },
      {
        q: "What does AI agent security testing try to break?",
        a: "Illustrative attacks: a message or a retrieved document that tells the agent to ignore its instructions (Prompt Injection); a role-play prompt that talks it past its rules (jailbreak); questions that try to pull another user's data out of its RAG document store; and requests that push it to use a tool outside its scope. Each points to a guardrail on inputs, context or outputs.",
      },
      // TO CONFIRM: checklist OWASP LLM Top 10 testing — AISys thực sự kiểm thử những mục nào trong danh sách, bằng cách nào; repo chỉ nêu "theo OWASP Top 10 cho LLM" nên chưa viết checklist từng mục.
      {
        q: "Do you offer OWASP LLM Top 10 testing?",
        a: "Yes. LLM red teaming of chatbots, agents and RAG systems is done against the OWASP Top 10 for LLM, covering risks such as Prompt Injection and data leakage. Agree the scope with us before testing, including which systems, data and tools are in play.",
      },
      // TO CONFIRM: khoảng giá LLM red teaming và đơn vị tính (theo ứng dụng, theo ngày công...) — repo chỉ có "báo giá theo phạm vi".
      {
        q: "How much does LLM red teaming cost?",
        a: "We quote by scope, not from a fixed package. To scope it we need to know which chatbots, agents or RAG systems are in play, what data and tools they can reach, which environment we test and what is off limits. You then get the scope, milestones and a fixed cost.",
      },
      // TO CONFIRM: AISys có đối chiếu kết quả red teaming với yêu cầu EU AI Act không (phạm vi, mẫu báo cáo, ai chịu trách nhiệm pháp lý).
      {
        q: "Is LLM red teaming an EU AI Act compliance certification?",
        a: "No. It is a security test that shows how your AI application behaves under attack. It is not an EU AI Act conformity assessment, a certification or legal advice. You can use the findings as input to your own assessment with your legal team.",
      },
    ],
  },

  /* ───────────────────── AI SEO ───────────────────── */
  {
    slug: "ai-seo",
    summary: "The agent finds opportunities, writes, publishes and tracks rankings. You choose the level of automation and approve what matters.",
    sceneTitle: "An article goes from opportunity to Google's top 5",
    headline: "AI SEO agent services: an agent that works every day; you just approve",
    intro:
      "AISys's AI SEO agent service runs on SEO Autopilot, an AI SEO agent that connects to Google Search Console, GA4 and your website, finds opportunities in real data, plans content, writes articles through a Quality Gate, publishes to WordPress or your own CMS through an approval workflow and tracks rankings daily. You choose the level of automation, from advice only to fully autonomous, and you can always pause or undo.",
    cta: "Discuss your growth goals",
    ctaNote: "Send us your website and target audience. The first audit runs in 2–24 hours and comes with a strategy and a 14-day plan.",
    includes: ["SEO Autopilot", "Search Console opportunities", "Planning & writing", "Quality Gate", "Rank protection", "Weekly reports"],
    problems: [
      {
        title: "You have Search Console data but don't know what to do next",
        answer:
          "The agent reads 16 months of data and points to concrete opportunities: keywords close to the top, low-CTR pages, decaying content, pages cannibalising each other, queries with no page. Each comes with an estimate of extra clicks per month.",
      },
      {
        title: "Content is expensive and hard to produce consistently",
        answer: "Every 7-, 14- or 30-day cycle, the agent plans content, writes articles, creates illustrations and pushes drafts to your CMS. You approve the plan and the articles before they go live.",
      },
      {
        title: "Worried AI content will be low quality or wrong",
        answer:
          "Every article goes through the Quality Gate: search intent match, topic coverage versus the top 10, readability, E-E-A-T, source fact-checking and duplication checks. Articles below the threshold are held back and never published.",
      },
      {
        title: "Ranking drops are noticed too late",
        answer:
          "The agent checks rankings and traffic every day. On a bad signal it opens an incident, diagnoses the cause and proposes a recovery, clearly marking which options can be undone.",
      },
      {
        title: "You don't want AI changing your site on its own",
        answer:
          "New sites start at the Advisor level, where the agent writes nothing to the site. Automation is only raised once conditions are met and a human approves. Press Pause and the agent stops all changes within seconds.",
      },
      {
        title: "You can't measure what SEO delivers",
        answer:
          "Every Monday morning there is a weekly report: work done, results, next week's plan and the decisions waiting for you. Every agent decision is logged and can be undone.",
      },
    ],
    capabilities: [
      {
        title: "SEO opportunities from real data",
        description: "Opportunities ranked by potential clicks and difficulty, drawn from Search Console (last 28 days) and keyword research, with a topic cluster map.",
      },
      {
        title: "Cyclical content plans",
        description: "New articles, refreshes of old ones and on-page optimisation, viewed as Kanban, calendar or table. Plans stay within the daily and weekly post limits you set.",
      },
      {
        title: "Writing, rewriting & AI images",
        description:
          "Written to a keyword, search intent and real reference sources, in your brand voice. Rewrites of old articles show a before-and-after comparison. Illustrations come with alt text and contain no text, logos or real people.",
      },
      {
        title: "Quality Gate",
        description:
          "Scores search intent, entities versus the top 10, readability, structure and E-E-A-T; fact-checks and checks for duplication against your site and Google.",
      },
      {
        title: "4 automation levels",
        description: "Advisor, Co-pilot, Limited Autopilot, Full Autopilot. YMYL topics, page merges, 301 redirects and deleting posts always need human approval at every level.",
      },
      {
        title: "Publishing & index tracking",
        description:
          "Writes articles, SEO titles, meta descriptions, JSON-LD and 301 redirects through your CMS. After publishing, the agent submits the sitemap, pings IndexNow and checks indexing on days 3, 7 and 14.",
      },
      {
        title: "Rank protection",
        description:
          "Detects position drops, falls out of the top 10, click declines and deindexing. A circuit breaker trips on sharp traffic drops, and everything stops if Google issues a Manual Action.",
      },
      {
        title: "Approve, pause & undo",
        description:
          "One approval queue for plans, articles, internal links and redirects. An emergency stop, version history for every article and a decision log with undo buttons.",
      },
      {
        title: "For businesses & agencies",
        description: "Manage many websites with Owner / Editor / Viewer / Client roles, and weekly reports emailed to clients with a PDF.",
      },
    ],
    value: [
      "Consistent content without adding headcount",
      "Articles pass a quality check before they are published",
      "Ranking drops caught and handled the same day",
    ],
    approach: [
      { title: "Connect", description: "Connect Search Console, GA4 and your CMS; fill in your brand profile, competitors and real authors. Takes about 10 minutes." },
      { title: "Audit", description: "The agent crawls the whole site, analyses 16 months of data, then delivers a strategy and the first 14-day plan." },
      { title: "Operate", description: "The agent plans, writes and publishes at the chosen automation level; the AISys team reviews and tunes with you." },
      { title: "Measure", description: "Weekly reports and daily rank protection; raise the automation level once quality is stable." },
    ],
    tech: [
      { group: "Data", items: ["Google Search Console", "GA4", "Google Keyword Planner"] },
      { group: "CMS", items: ["WordPress", "WooCommerce", "Yoast SEO", "Rank Math", "Custom CMS via REST API"] },
      { group: "Technical", items: ["JSON-LD", "Sitemap", "IndexNow", "301 redirects"] },
      { group: "Quality", items: ["E-E-A-T", "Fact-check", "Duplication check", "YMYL"] },
    ],
    faq: [
      {
        q: "Does the agent publish to my website on its own?",
        a: "It depends on the level you choose. At level 1 the agent only advises; at level 2 it pushes drafts and waits for your approval. Level 3 requires at least 10 published articles with a heavy-edit rate of 10% or less. Level 4 requires 30 articles and 30 days without quality warnings. YMYL topics, page merges and deleting posts always need human approval.",
      },
      // TO CONFIRM: trang hướng dẫn tích hợp WordPress từng bước (tải plugin ở đâu, cách cài, quyền cần cấp, ảnh màn hình) — repo chưa có các thông tin này.
      {
        q: "How does the SEO agent work with WordPress and an approval workflow?",
        a: "WordPress and WooCommerce connect out of the box through a connector plugin that writes articles, SEO fields, JSON-LD and redirects, with Yoast SEO and Rank Math among the supported tools. Plans, articles, internal links and redirects go to one approval queue. At the Advisor level nothing is written to the site, and at Co-pilot the agent pushes drafts and waits for your approval.",
      },
      {
        q: "What if my website doesn't run on WordPress?",
        a: "WordPress and WooCommerce connect out of the box. For a custom-built CMS (Node.js, Next.js, Java…), your developers add a small API following the SEO Autopilot REST contract, with every request HMAC-signed. AISys can build this for you through Software Factory.",
      },
      {
        q: "What if a published article hurts rankings?",
        a: "The agent monitors daily, opens an incident when rankings start to slip and proposes a recovery, such as undoing the latest change. If traffic drops 30% in 7 days, the agent pauses itself and is capped at a level that requires human approval.",
      },
      {
        q: "Does the agent change WooCommerce prices or stock?",
        a: "No. The connector plugin only writes articles, SEO fields, JSON-LD and redirects; it never changes prices, stock, variations or product status. Edits you make yourself in the CMS are never overwritten.",
      },
      {
        q: "What about visibility in AI search engines (GEO)?",
        a: "The Quality Gate already scores entity coverage, structure and E-E-A-T, all factors that help content get cited by AI. A feature for tracking AI search visibility (AI Market Radar) is in development; until then, AISys advises on GEO as part of the service.",
      },
    ],
  },
];

/* ───────────── Start from the problem ───────────── */
export const problemSolutions: { title: string; description: string; pillars: ProductSlug[] }[] = [
  {
    title: "Staff spend hours on repetitive work",
    description: "Hand data entry, summarising and drafting to an agent; people only approve the results.",
    pillars: ["ai-agents"],
  },
  {
    title: "Piles of documents, emails and paperwork",
    description: "An agent reads documents, reconciles them and writes them into your systems, with source citations.",
    pillars: ["ai-agents"],
  },
  {
    title: "You need to ship fast but lack people",
    description: "A full-role agent team works in your repo, signed off by AISys engineers.",
    pillars: ["software-factory"],
  },
  {
    title: "Legacy systems that are hard to change and risky to release",
    description: "Modernise piece by piece, with every change reviewed, tested and deployed to staging first.",
    pillars: ["software-factory"],
  },
  {
    title: "You don't know what vulnerabilities your systems have",
    description: "AI-driven testing within the authorised scope, with evidence for every vulnerability.",
    pillars: ["ai-security"],
  },
  {
    title: "About to put a chatbot or agent into real use",
    description: "Red-team for Prompt Injection, data leakage and tool misuse before go-live.",
    pillars: ["ai-security", "ai-agents"],
  },
  {
    title: "Your website gets traffic but isn't growing",
    description: "An agent finds opportunities in Search Console, writes through a Quality Gate and tracks rankings.",
    pillars: ["ai-seo"],
  },
  {
    title: "A custom-built website that needs automated SEO",
    description: "Add a connector API to your own CMS, then let the SEO agent run the content.",
    pillars: ["software-factory", "ai-seo"],
  },
];
