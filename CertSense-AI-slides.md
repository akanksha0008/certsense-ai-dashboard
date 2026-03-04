---
title: CertSense AI – Certificate SRE Copilot
---

## Slide 1 – Title

**Title**  
CertSense AI – Certificate SRE Copilot

**Subtitle**  
AI-powered certificate debugging and remediation for DigiCert customers

**Footer**  
Hackathon 2026 – Team &lt;Your Team Name&gt;

**Visual suggestion**  
Full-width background image: screenshot of the CertSense AI dashboard (dark UI) faded behind the title.

---

## Slide 2 – The pain today

- **Certificate issues still cause real outages**
  - Expired, mis-chained, misconfigured endpoints
- **Diagnosis is slow and expert-heavy**
  - SREs dig through logs, TLS traces, and multiple tools
- **Runbooks are tribal knowledge**
  - Fix steps live in wikis, Slack, or one engineer’s head
- **Existing dashboards are descriptive, not prescriptive**
  - Great at counts and charts, not at “what do I do now?”

**Visual suggestion**  
Small screenshot of current DigiCert ONE / Trust Lifecycle dashboard on the right to show today’s state.

---

## Slide 3 – Where CertSense AI fits

- **Category 2 – Certificate Agility**
  - Renewal readiness overview
  - Auto-renew coverage vs manual renewals
- **Category 1 – AI Evolution & Revolution**
  - AI root-cause and impact analysis for cert/TLS errors
  - AI-generated fix scripts and runbooks
- **Category 4 – Intelligent Trust Platform (RASS)**
  - SRE-style KPIs and fleet insights
  - Designed to plug into DigiCert ONE as a thin AI layer

**Visual suggestion**  
Simple Venn/3-pillar graphic with the three categories as labeled circles or columns.

---

## Slide 4 – CertSense AI – What it does

**Live certificate error stream**

- Real-time view of certificate and TLS failures
- Search and filter by severity, tag, and time
- Built for “what is breaking right now?”

**AI debug service**

- Input: domain + error message
- Output:
  - Root cause
  - Business impact
  - Recommended fix
  - Confidence score
  - Optional fix script + runbook steps

**Fleet intelligence**

- Renewal readiness and expiry buckets
- Auto-renew vs manual renewals
- “Analyze critical certs” – AI summarises patterns and proposes fleet actions

**Visual suggestion**  
Side-by-side cropped screenshots:
- Left: live error stream with severity badges.  
- Right: AI analysis panel showing root cause / impact / fix.

---

## Slide 5 – Demo map

1. **Renewal readiness dashboard**
   - Certificates expired or expiring
   - Auto-renew coverage vs manual renewals
2. **Critical fleet analysis with AI**
   - Analyze top critical certs in one click
   - Get a single fleet-level recommendation
3. **Per-incident AI fix plan**
   - Ask AI on a specific error in the live stream
   - See root cause, impact, fix script, and runbook
4. **AI Debug Assistant**
   - Chat interface for ad-hoc questions
   - Reuses the same structured debug API

**Visual suggestion**  
Annotated dashboard screenshot with arrows pointing to:
- Renewal section  
- Critical analysis panel  
- Error stream  
- AI Debug Assistant chat.

---

## Slide 6 – How it works

- **Frontend – Next.js 14 + TypeScript**
  - App Router, Tailwind CSS, Framer Motion
  - Calls `/api/debug` route from client components
- **Backend – Spring Boot REST API**
  - Endpoint: `POST /api/debug`
  - Request: `{ "domain": "...", "errorMessage": "..." }`
  - Response:
    - `rootCause`
    - `impact`
    - `recommendedFix`
    - `confidenceScore`
    - `fixScript?`
    - `runbookSteps?`
- **AI / Logic**
  - Today: mock AI or OpenAI-backed implementation
  - Tomorrow: feed with DigiCert ONE telemetry & cert inventory

**Visual suggestion**  
Simple left-to-right architecture diagram:
- DigiCert ONE / cert telemetry → CertSense Debug API → Next.js UI.

---

## Slide 7 – Certificate agility in action

**Renewal readiness**

- Buckets certificates by time to expiry:
  - Expired, 0–7, 8–30, 31–90, &gt; 90 days
- Shows auto-renew enabled vs manual renewals
- Helps teams prioritize automation and renewal work

**Critical fleet analysis**

- Button: “Analyze critical certificates”
- Runs AI analysis across top critical certs
- Summarises:
  - How many look like chain issues
  - How many are expiry-related
  - Recommended fleet-level actions (e.g. standardize full chain, enforce auto-renew)

**Visual suggestion**  
- Left: screenshot of the Renewal readiness bar chart.  
- Right: screenshot of the Critical fleet analysis panel after running.

---

## Slide 8 – From error to fix plan

- Live certificate error stream with severity and tags
- For any row, click **“Ask AI”**:
  - Explains **root cause** in plain language
  - Describes **business impact** (who is affected)
  - Suggests a **recommended fix** with confidence
- Adds a concrete **fix script** (e.g. OpenSSL / Certbot snippet)
- Generates a short **runbook**:
  - 3–5 operational steps from investigation to verification
- Designed so a junior engineer can execute safely at 2am

**Visual suggestion**  
Screenshot zoomed into a single error row with the AI analysis panel open, showing root cause, impact, fix script, and runbook list.

---

## Slide 9 – Extending DigiCert ONE

**Today – existing dashboards**

- Certificate inventory and expiry charts
- CA/vendor breakdowns
- Connector and automation status
- Alerts for agent and communication errors

**With CertSense AI**

- Adds **incident-centric workflows**: live error stream + Ask AI
- Turns raw errors into **root cause + impact + fix plan**
- Uses AI to create **fleet-level summaries** and actions
- Designed to sit on top of existing data and UIs, not replace them

**Visual suggestion**  
Two-image comparison:
- Left: existing DigiCert ONE dashboard.  
- Right: CertSense AI dashboard with AI panels highlighted.

---

## Slide 10 – Impact and roadmap

- **Customer impact**
  - Faster MTTR for certificate/TLS incidents
  - Less dependence on niche TLS experts for every team
  - Clearer communication between SREs and business stakeholders
- **Next steps**
  - Feed real DigiCert ONE telemetry into the debug API
  - Tag endpoints by environment (prod / staging / internal) for prioritization
  - Push AI-generated runbooks into Jira / PagerDuty as tickets or incidents
  - Add richer analytics: SLOs for cert health and TLS correctness

**Tagline**  
CertSense AI – from dashboards to decisions and copy-pasteable fixes.

**Visual suggestion**  
Simple icon row (clock, shield, people, gears) under the bullets to represent MTTR, security, collaboration, and automation.

