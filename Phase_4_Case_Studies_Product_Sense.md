# Phase 4 — Case Studies & Product Sense (Week 7–8)
## Complete Study Guide: Build Your Arsenal of AI Product Teardowns

---

## 🗓️ Week 7: Real-World AI Case Studies

### Case Study 1: GitHub Copilot — AI-Powered Code Completion

#### Background
GitHub Copilot is an AI pair programmer that suggests code as developers type. Launched in 2021, it became one of the most successful AI products in enterprise software.

#### Product Decisions to Study

| Decision | What They Did | Why It Matters for PMs |
|:--|:--|:--|
| **Model choice** | Used OpenAI Codex (fine-tuned GPT) | Specialized fine-tuning beats general-purpose for domain tasks |
| **UX pattern** | Inline "ghost text" suggestions | Non-intrusive — users can accept or ignore |
| **Confidence handling** | Only shows suggestions above a threshold | Reduces noise, improves trust |
| **Pricing** | $10/month individual, $19/month business | Freemium to paid — proved value before charging |
| **Feedback loop** | Accept/reject signals improve suggestions | Built-in evaluation from day 1 |

#### Key Metrics GitHub Likely Tracks
- **Acceptance rate** — % of suggestions accepted by developers
- **Keystrokes saved** — Quantifies productivity gain
- **Time to first suggestion** — Latency metric
- **Code quality of accepted suggestions** — Do suggestions introduce bugs?
- **Retention** — Do developers keep using it?

#### PM Lessons
1. **Start with power users** — Launched to developers (high tolerance for imperfection)
2. **Make it easy to reject** — Low-friction "ignore" builds trust
3. **Measure real value** — "Keystrokes saved" is more meaningful than "suggestions made"
4. **The 80/20 of accuracy** — Better to make fewer, higher-quality suggestions than many poor ones

---

### Case Study 2: Perplexity AI — AI-Powered Search

#### Background
Perplexity reimagined search by combining LLMs with real-time web retrieval, providing sourced, conversational answers instead of blue links.

#### Product Architecture (RAG in Action)
```
User Query → Web Search (Real-time) → Retrieve Top Sources
                                              │
                                              ▼
                                    LLM Synthesizes Answer
                                    + Inline Citations [1][2][3]
                                              │
                                              ▼
                                    User Sees: Answer + Sources
```

#### What Makes It Work

| Feature | Traditional Search | Perplexity's Approach |
|:--|:--|:--|
| **Output** | 10 blue links | Synthesized paragraph with citations |
| **Trust** | User evaluates each link | Citations let users verify claims |
| **Follow-up** | New search query | Conversational — refine your question |
| **Depth** | Surface-level snippets | Deep synthesis across multiple sources |

#### Key PM Decisions
1. **Citations are non-negotiable** — Every claim is sourced (fights hallucination)
2. **Real-time retrieval** — Uses live web search, not stale training data
3. **Focus mode** — Let users choose sources (academic, YouTube, Reddit)
4. **Speed over perfection** — Streams the answer as it's generated

#### PM Lessons
1. **RAG is the answer to hallucination in information products**
2. **Trust = Transparency** — Showing sources is the single best UX for AI trust
3. **AI doesn't replace the workflow, it transforms it** — Users still need to verify, but the work is 10x easier
4. **Streaming UX** — Making the answer appear word-by-word feels faster even if total time is the same

---

### Case Study 3: Duolingo Max — AI-Powered Language Learning

#### Background
Duolingo integrated GPT-4 into its language learning app to create two new features: "Explain My Answer" and "Roleplay."

#### Product Decisions

| Feature | What It Does | PM Decision |
|:--|:--|:--|
| **Explain My Answer** | AI explains why your answer was wrong/right | Turns errors into learning moments |
| **Roleplay** | AI simulates real conversations with characters | Practice speaking without social anxiety |
| **Guardrails** | AI stays in character, on-topic, age-appropriate | Safety first for 500M+ users |
| **Pricing** | Premium tier ($30/month) | AI features justify premium pricing |

#### Architecture
```
User Answer → Duolingo's existing grading system → GPT-4 for explanation
                                                         │
                                                    System Prompt:
                                                    - Stay in character
                                                    - Use target language
                                                    - Age-appropriate
                                                    - Encourage the learner
```

#### PM Lessons
1. **AI enhances the core product, doesn't replace it** — Grammar rules still taught traditionally
2. **Guardrails make or break consumer AI** — Strict system prompts for safety
3. **AI enables personalization at scale** — Every user gets a unique tutor
4. **Monetization strategy** — AI features used to justify premium pricing tier

---

### Case Study 4: Fraud Detection AI (Enterprise B2B)

#### The Problem
A major bank processes 50 million transactions daily. Their rule-based fraud detection system generates 100,000+ alerts/day, overwhelming human analysts. 95% of alerts are false positives.

#### The AI PM's Solution: Confidence-Based Routing

```
Transaction → AI Model Scores Risk (0-100)
                      │
        ┌─────────────┼─────────────┐
        │             │             │
   Score > 90    50 < Score < 90   Score < 50
   AUTO-BLOCK    HUMAN REVIEW     AUTO-CLEAR
   (High conf)   (Medium conf)    (Low risk)
        │             │             │
   ~2% of txns   ~8% of txns    ~90% of txns
```

#### Key Metrics

| Metric | Before AI | After AI | Impact |
|:--|:--|:--|:--|
| **False positive rate** | 95% | 35% | -63% |
| **Analyst workload** | 100K alerts/day | 15K alerts/day | -85% |
| **Fraud detection rate** | 70% | 92% | +31% |
| **Average resolution time** | 4 hours | 45 minutes | -81% |

#### PM Lessons
1. **AI doesn't replace humans — it routes work intelligently**
2. **Confidence scores are a product feature, not just a technical metric**
3. **The business case is clear: cost savings + better outcomes**
4. **The biggest risk isn't the AI being wrong — it's the AI auto-clearing actual fraud**

---

### Case Study 5: Healthcare Predictive AI (Early Intervention)

#### The Problem
A hospital system deploys an AI model to predict which patients are at high risk of readmission within 30 days. The model works well technically, but clinicians ignore the alerts.

#### Why Clinicians Ignored It
1. **Alert fatigue** — Too many alerts, most were wrong
2. **No explanation** — "This patient is high risk" without saying WHY
3. **No action path** — Alert told them the problem but not what to DO
4. **Trust deficit** — "Why should I trust a black box?"

#### The AI PM's Redesign

```
BEFORE:                          AFTER:
┌──────────────────┐            ┌────────────────────────────┐
│ ⚠️ HIGH RISK      │            │ ⚠️ HIGH RISK (87% conf.)    │
│ Patient #12345   │            │ Patient: John D., 68       │
│                  │            │                            │
│                  │            │ WHY: 3 factors identified  │
│                  │            │ • Readmitted 2x in 90 days │
│                  │            │ • Uncontrolled diabetes    │
│                  │            │ • Lives alone (no support) │
│                  │            │                            │
│                  │            │ RECOMMENDED ACTIONS:       │
│                  │            │ □ Schedule follow-up in 7d │
│                  │            │ □ Assign care coordinator  │
│                  │            │ □ Review medication plan   │
│                  │            │                            │
│                  │            │ [Accept] [Override] [Flag] │
└──────────────────┘            └────────────────────────────┘
```

#### PM Lessons
1. **Technical accuracy ≠ product success** — The model was 85% accurate both times
2. **Explainability is a product requirement, not a nice-to-have**
3. **AI must fit into existing workflows** — Don't ask people to change how they work
4. **Actionability > Information** — Tell users what to DO, not just what IS

---

## 🗓️ Week 8: Product Teardown Framework & Practice

### The AI Product Teardown Template

Use this template for every AI product you analyze:

```markdown
# AI Product Teardown: [Product Name]

## 1. Overview
- **What it does**: [One sentence]
- **Target user**: [Who uses it]
- **Business model**: [How it makes money]
- **AI approach**: [LLM / RAG / Agent / Fine-tuned / Hybrid]

## 2. Core Value Proposition
- What job is this product hired to do?
- What's the alternative without AI?
- How much better is the AI version? (Quantify if possible)

## 3. AI Architecture (Best Guess)
- What model likely powers it?
- Is it using RAG? (Does it cite sources?)
- Is it an agent? (Does it take actions?)
- Fine-tuned or prompt-engineered?

## 4. UX Analysis
- How does it handle loading/latency?
- How does it present uncertainty?
- How does it handle errors/failures?
- What feedback mechanisms exist?

## 5. Failure Mode Analysis
- Where does it hallucinate?
- What adversarial inputs break it?
- What edge cases does it miss?
- How does it handle off-topic queries?

## 6. Metrics I'd Track
| Metric | Why |
|:--|:--|
| [Metric 1] | [Reason] |
| [Metric 2] | [Reason] |

## 7. What I'd Improve
| Improvement | Expected Impact | Effort |
|:--|:--|:--|
| [Improvement 1] | [Impact] | [Effort] |

## 8. Key Takeaways
- [Insight 1]
- [Insight 2]
- [Insight 3]
```

---

### Products to Teardown (Practice List)

#### Tier 1: Must-Analyze (Do These First)
1. **ChatGPT** — The benchmark for conversational AI
2. **GitHub Copilot** — AI-powered developer tools
3. **Perplexity** — AI-powered search
4. **Notion AI** — AI embedded in productivity tools
5. **Grammarly** — AI-powered writing assistant

#### Tier 2: Deep Dive When Ready
6. **Midjourney / DALL-E** — Image generation
7. **Cursor** — AI-native code editor
8. **Claude** — Safety-focused conversational AI
9. **Google Gemini** — Multimodal AI assistant
10. **Jasper** — AI content marketing platform

---

## 📚 Free Resources

### Case Study Sources
| Source | Link | Type |
|:--|:--|:--|
| OpenAI Customer Stories | [openai.com/customers](https://openai.com/customers/) | Official case studies |
| The Product Folks | [theproductfolks.com](https://www.theproductfolks.com/product-management-case-studies-categories/rca) | PM case study library |
| Soni Sharma (Medium) | [sonisharma.medium.com](https://sonisharma.medium.com/) | AI-specific case studies |
| a16z — AI Case Studies | [future.a16z.com](https://future.a16z.com/) | Strategic analysis |
| Lenny's Newsletter — AI Interviews | [lennysnewsletter.com](https://www.lennysnewsletter.com/) | PM leader interviews |

### YouTube
- **The Product Folks** — Case study breakdowns
- **Product Alliance** — Product sense interview practice
- **HelloPM** — AI product strategy deep dives

---

## ✅ Phase 4 Assignments

### Assignment 1: Full Product Teardown
Choose ONE AI product from Tier 1 and write a complete teardown using the template above. Spend at least 2 hours using the product intensively before writing.

### Assignment 2: Competitive Landscape Analysis
Compare 3 AI search products (Perplexity, Google AI Overviews, ChatGPT Search):
- How do they handle citations?
- How do they handle uncertainty?
- What are the UX differences?
- Which is best for which use case?
- If you were PM, what would you build differently?

### Assignment 3: Design an AI Feature
**Scenario**: You're the PM for Zomato/Swiggy. Design an AI-powered feature for the app.
- What problem does it solve?
- What AI approach would you use?
- How would you handle failures/errors?
- What metrics would you track?
- Write a 1-page mini-PRD
