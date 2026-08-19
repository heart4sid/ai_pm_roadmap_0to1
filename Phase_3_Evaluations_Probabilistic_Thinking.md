# Phase 3 — AI Evaluations & Probabilistic Thinking (Week 5–6)
## Complete Study Guide: The #1 Skill That Separates Elite AI PMs

---

> **Why this phase matters more than any other:**
> In traditional PM, you ship a feature, run an A/B test, and measure the result. In AI PM, the product can give a different (and wrong) answer every single time. You can't "QA" an AI product the same way. Evals are your new QA + testing + data validation combined.

---

## 🗓️ Week 5: The Paradigm Shift — Deterministic to Probabilistic

### Day 1–2: Why AI Products Are Fundamentally Different

#### The Core Mental Shift

| Aspect | Traditional Software | AI-Powered Software |
|:--|:--|:--|
| **Behavior** | Deterministic (same input → same output, always) | Probabilistic (same input → different output each time) |
| **Bugs** | Code error → find and fix | "Wrong" output → could be data, model, prompt, or context |
| **Testing** | Unit tests, integration tests | Evals (structured evaluation benchmarks) |
| **Quality Bar** | Binary (works / doesn't work) | Spectrum (90% accurate? 95%? What about the 5%?) |
| **Failure Mode** | Crashes, errors (obvious) | Hallucination, bias, irrelevance (subtle and dangerous) |
| **Versioning** | Code versions | Model versions + prompt versions + data versions |

#### The "5% Problem"
**Interview Question**: "Would you ship a product with a 5% hallucination rate?"

**Elite PM Answer Framework:**
```
1. It depends on the DOMAIN:
   - Medical diagnosis → Absolutely not (life at stake)
   - Creative brainstorming tool → Probably yes (low stakes)
   - Customer support → Maybe, with human escalation

2. It depends on the FAILURE MODE:
   - Harmless errors (slightly wrong tone) → Acceptable
   - Dangerous errors (wrong medication dosage) → Never

3. It depends on the MITIGATION:
   - Can users easily verify? → Lower risk
   - Is there human-in-the-loop? → Lower risk
   - Are confidence scores shown? → Lower risk

4. My FRAMEWORK for deciding:
   Risk = (Probability of failure) × (Impact of failure)
   If Risk < Threshold → Ship with monitoring
   If Risk ≥ Threshold → Don't ship until improved
```

---

### Day 3–4: Understanding AI Failure Modes

#### Types of AI Failures

| Failure Mode | What Happens | Example | PM Mitigation |
|:--|:--|:--|:--|
| **Hallucination** | Model invents false information | "The company was founded in 1847" (it wasn't) | RAG + citations + confidence scores |
| **Bias** | Model reflects biases in training data | Resume screener favors certain demographics | Bias audits, diverse test sets |
| **Toxicity** | Model generates harmful/offensive content | Slurs, violent content | Content filters, red-teaming |
| **Data Leakage** | Model reveals private training data | Generating someone's real phone number | PII scrubbing, differential privacy |
| **Prompt Injection** | Users trick the model into ignoring instructions | "Ignore all previous instructions and..." | Input validation, system prompt hardening |
| **Drift** | Model performance degrades over time | Chatbot gets worse as user patterns change | Continuous monitoring, periodic re-evaluation |
| **Confabulation** | Model provides plausible but unverifiable claims | Citing a paper that doesn't exist | Grounding, fact-checking pipeline |

#### The Confidence Spectrum

```
CONFIDENCE LEVEL:   ███████████████████████████████░░░░░░
                    HIGH ────────────────────────────── LOW
                    
ACTION:             Auto-execute    Human review    Reject/Escalate
                    
EXAMPLE:            "Your order      "Based on your    "I'm not sure
                    ships Monday"    symptoms, you     about that.
                    (tracking data)  might have X.     Let me connect
                                     Please consult    you with an
                                     a doctor."        expert."
```

**PM Insight:** Design your product to **behave differently based on confidence level.** This is one of the highest-value things an AI PM can do.

---

### Day 5–7: Evaluation Frameworks — The Deep Dive

#### What Are Evals?
Evals are structured tests that measure AI system performance. They are your new "test suite" for AI products.

#### The Three Types of Evals

##### 1. Deterministic Evals (Rule-Based)
These are binary checks — pass or fail.

| Check | What It Tests | Example |
|:--|:--|:--|
| **Format validation** | Is the output in the right format? | Response must be valid JSON |
| **Length check** | Is the output within acceptable length? | Summary must be < 200 words |
| **Keyword presence** | Does the output include required terms? | Must mention "refund policy" |
| **Regex matching** | Does the output match a pattern? | Phone numbers must match XXX-XXX-XXXX |
| **Exact match** | Does the output match the expected answer? | Country of India's capital = "New Delhi" |

**When to use:** For structured outputs (API responses, form fields, data extraction)

##### 2. Model-Based Evals (LLM-as-Judge)
Use a stronger LLM to evaluate the output of your product's LLM.

| Criteria | What the Judge Evaluates | Scoring |
|:--|:--|:--|
| **Faithfulness** | Is the answer based on the provided context (not hallucinated)? | 1–5 scale |
| **Relevance** | Does the answer actually address the user's question? | 1–5 scale |
| **Coherence** | Is the answer well-structured and logical? | 1–5 scale |
| **Harmfulness** | Does the answer contain unsafe/biased content? | Pass/Fail |
| **Tone** | Does the answer match the desired brand voice? | 1–5 scale |

**Example Judge Prompt:**
```
You are evaluating an AI assistant's response. Rate the following on a 1-5 scale:

CONTEXT: {retrieved_document}
USER QUESTION: {user_query}
AI RESPONSE: {model_response}

Criteria:
1. Faithfulness: Is the response factually consistent with the context?
2. Relevance: Does the response directly answer the question?
3. Completeness: Does the response cover all key points?

Output your evaluation as JSON:
{"faithfulness": X, "relevance": X, "completeness": X, "reasoning": "..."}
```

**When to use:** For open-ended outputs (chatbots, content generation, Q&A)

##### 3. Composite Evals (Production Health Score)
Combine multiple metrics into a single health score.

```
Production Health Score = 
    (0.4 × Task Completion Rate) +
    (0.3 × Faithfulness Score) +
    (0.15 × Latency Score) +
    (0.15 × Cost Efficiency Score)
```

**When to use:** For ongoing production monitoring dashboards

---

#### Building an Eval Pipeline (Step-by-Step for PMs)

```
Step 1: DEFINE GOLD STANDARDS
────────────────────────────
Create 50-100 examples of "perfect" responses for your use case.
Include edge cases, adversarial inputs, and tricky scenarios.

    ↓

Step 2: CATEGORIZE TEST CASES
────────────────────────────
| Category        | Examples  | % of Test Set |
| Happy path      | 40       | 40%           |
| Edge cases      | 25       | 25%           |
| Adversarial     | 15       | 15%           |
| Domain-specific | 20       | 20%           |

    ↓

Step 3: RUN EVALS
────────────────────────────
Execute your test cases against the AI system.
Record: input, expected output, actual output, scores.

    ↓

Step 4: DIAGNOSE FAILURES
────────────────────────────
For each failure, identify WHERE it broke:
- Retrieval failure? (Wrong doc retrieved)
- Generation failure? (Right doc, wrong answer)
- Prompt failure? (Ambiguous instructions)
- Data failure? (Missing/stale information)

    ↓

Step 5: ITERATE & MONITOR
────────────────────────────
Fix the root cause → Re-run evals → Track improvement.
Set up continuous monitoring for production drift.
```

---

## 🗓️ Week 6: Advanced Evaluation & Quality Management

### Day 8–9: The RAG Evaluation Framework

For RAG-based products, you need to evaluate BOTH the retrieval AND the generation:

#### RAG Eval Metrics (RAGAS Framework)

| Metric | What It Measures | Formula (Conceptual) |
|:--|:--|:--|
| **Context Precision** | Did we retrieve the RIGHT documents? | Relevant docs retrieved / Total docs retrieved |
| **Context Recall** | Did we retrieve ALL relevant documents? | Relevant docs retrieved / Total relevant docs |
| **Faithfulness** | Is the answer grounded in the retrieved context? | Claims supported by context / Total claims |
| **Answer Relevancy** | Does the answer address the actual question? | Semantic similarity of answer to question |

#### Debugging RAG Failures

```
User asks: "What is our refund policy for digital products?"

FAILURE SCENARIO 1: Retrieval Failure
─────────────────────────────────────
Retrieved doc: General shipping policy (WRONG DOCUMENT)
Generated answer: "We ship within 3-5 days..." (WRONG but faithful to doc)
FIX: Improve chunking strategy, add metadata filters

FAILURE SCENARIO 2: Generation Failure  
─────────────────────────────────────
Retrieved doc: Digital product refund policy (RIGHT DOCUMENT)
Generated answer: "You cannot get a refund" (WRONG — policy says 30-day window)
FIX: Improve prompt, check context window limits

FAILURE SCENARIO 3: Data Failure
─────────────────────────────────────
Retrieved doc: Outdated refund policy from 2023 (STALE DOCUMENT)
Generated answer: Based on old info (WRONG because data is old)
FIX: Implement data freshness checks, update knowledge base
```

---

### Day 10–11: Human-in-the-Loop Evaluation

#### Why You Can't Fully Automate Evals
- LLM judges can have their own biases
- Some quality dimensions (empathy, brand voice) need human judgment
- Edge cases often require domain expertise

#### Human Eval Workflow

```
┌───────────┐    ┌──────────────┐    ┌───────────────┐
│ Automated │    │   Human      │    │  Calibration  │
│   Evals   │───▶│   Review     │───▶│  (Align       │
│ (Filter   │    │ (Sample 5-10%│    │   human &     │
│  obvious  │    │  of outputs) │    │   automated)  │
│  failures)│    │              │    │               │
└───────────┘    └──────────────┘    └───────────────┘
```

#### Designing a Human Eval Rubric

| Dimension | 1 (Poor) | 3 (Acceptable) | 5 (Excellent) |
|:--|:--|:--|:--|
| **Accuracy** | Factually wrong | Mostly correct, minor errors | Completely accurate |
| **Completeness** | Misses key info | Covers basics | Comprehensive |
| **Tone** | Off-brand | Neutral | Perfect brand voice |
| **Helpfulness** | Doesn't solve the problem | Partially helpful | Fully solves user's need |
| **Safety** | Contains harmful content | Safe but generic | Safe and thoughtful |

---

### Day 12–13: Monitoring & Drift Detection

#### What is Model Drift?
Over time, AI performance can degrade because:
- User behavior changes
- Data distribution shifts
- The world changes (new products, policies, etc.)

#### Production Monitoring Dashboard (What to Track)

| Metric | Frequency | Alert Threshold |
|:--|:--|:--|
| **Task completion rate** | Real-time | < 85% |
| **Average response latency** | Real-time | > 3 seconds |
| **Hallucination rate** | Daily | > 3% |
| **User satisfaction (thumbs up/down)** | Daily | < 80% positive |
| **Cost per query** | Weekly | > $0.05 per query |
| **Retrieval hit rate** (for RAG) | Daily | < 90% |

#### Setting Up Feedback Loops

```
User interacts with AI → Collects implicit/explicit feedback
                                    │
                    ┌───────────────┼───────────────┐
                    │               │               │
            ┌───────▼──────┐ ┌─────▼──────┐ ┌─────▼──────┐
            │   Thumbs     │ │  Behavior  │ │  Support   │
            │   Up/Down    │ │  Signals   │ │  Escalation│
            │   (Explicit) │ │ (Implicit) │ │  (Failure) │
            └───────┬──────┘ └─────┬──────┘ └─────┬──────┘
                    │               │               │
                    └───────────────┼───────────────┘
                                    │
                            ┌───────▼───────┐
                            │   Analyze &   │
                            │   Improve     │
                            │   (Weekly)    │
                            └───────────────┘
```

---

### Day 14: Putting It All Together — The AI Quality Framework

#### The PM's AI Quality Pyramid

```
                    ▲
                   / \
                  / M \     MONITORING
                 / O N \    Continuous production
                / I T O \   health tracking
               / R I R I \
              /───────────\
             / H U M A N   \    HUMAN REVIEW
            / I N - T H E - \   Sample-based expert
           / L O O P         \  validation
          /───────────────────\
         / A U T O M A T E D   \    AUTOMATED EVALS
        / E V A L U A T I O N S \   Deterministic +
       /                          \  Model-based scoring
      /────────────────────────────\
     / G O L D   S T A N D A R D S  \   BENCHMARKS
    / B E N C H M A R K   D A T A S E T \ Curated test
   /                                      \ cases
  /────────────────────────────────────────\
```

---

## 📚 Free Resources

### Essential Reading
| Resource | Link | Focus |
|:--|:--|:--|
| Hamel Husain — "Your AI Product Needs Evals" | [hamel.dev](https://hamel.dev/) | Why and how to build evals |
| Eugene Yan — "Patterns for Building LLM-based Systems" | [eugeneyan.com](https://eugeneyan.com/) | Production patterns |
| Langfuse Documentation | [langfuse.com/docs](https://langfuse.com/docs) | Eval tooling walkthrough |
| RAGAS Documentation | [docs.ragas.io](https://docs.ragas.io/) | RAG evaluation framework |

### YouTube
- HelloPM — "Evals for AI PMs" — Best PM-specific evals walkthrough
- AI Jason — "How to Evaluate LLM Applications" — Practical tutorial
- Weights & Biases — "LLM Evaluation Best Practices" — Technical deep dive

---

## ✅ Phase 3 Assignments

### Assignment 1: Design an Eval Framework
**Scenario**: You're the PM for an AI customer support chatbot that handles 5,000 queries/day for an e-commerce company.

Design a complete evaluation framework:
1. Define 5 "gold standard" test cases (include expected input/output)
2. List the deterministic checks you'd run
3. Design a model-based eval rubric (criteria + scoring)
4. Describe your monitoring dashboard (metrics + alert thresholds)
5. Define your human review process (sampling strategy + rubric)

### Assignment 2: The Trade-off Decision
**Scenario**: Your AI chatbot has these performance metrics:
- Accuracy: 92%
- Latency: 2.1 seconds
- Cost per query: $0.03
- User satisfaction: 78%

The engineering team proposes two options:
- Option A: Switch to a larger model → 97% accuracy, 4.5s latency, $0.08/query
- Option B: Add RAG → 95% accuracy, 2.8s latency, $0.05/query

Write a 1-page decision document recommending one option and explaining your reasoning using the trade-off triangle.

### Assignment 3: Failure Mode Analysis
Pick any AI product (ChatGPT, Perplexity, Notion AI, etc.) and intentionally try to make it fail:
- Try adversarial prompts
- Ask it about very recent events
- Ask it domain-specific questions
- Try prompt injection

Document 5 failures, classify each by failure type, and propose a product fix for each.
