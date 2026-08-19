# Phase 6 — Interview Preparation (Week 11–12)
## Complete Guide: Nail Every AI PM Interview

---

## The 4 Pillars of AI PM Interviews

```
┌─────────────────────────────────────────────────┐
│              AI PM INTERVIEW                     │
│                                                  │
│  ┌───────────┐  ┌───────────┐  ┌────────────┐  │
│  │   AI      │  │ Technical │  │ Execution  │  │
│  │ Product   │  │ Literacy  │  │ & Trade-   │  │
│  │  Sense    │  │           │  │   offs     │  │
│  └───────────┘  └───────────┘  └────────────┘  │
│                                                  │
│              ┌────────────┐                      │
│              │  Vibe      │                      │
│              │ Coding /   │                      │
│              │ Prototyping│                      │
│              └────────────┘                      │
└─────────────────────────────────────────────────┘
```

---

## Pillar 1: AI Product Sense

### What Interviewers Test
- Can you design AI products that account for uncertainty?
- Do you understand when AI is the right solution and when it's not?
- Can you define success metrics for probabilistic products?

### Framework for AI Product Design Questions

```
STEP 1: CLARIFY
─────────────────
"Before I dive in, let me ask a few questions..."
- Who is the user? (Consumer vs. enterprise)
- What's the core problem? (Not the solution)
- What constraints exist? (Budget, timeline, data availability)
- What does success look like?

STEP 2: FRAME THE PROBLEM
─────────────────
"The core user problem I'm solving is..."
- State the problem clearly
- Explain why AI is needed (vs. a rule-based approach)
- Identify the jobs-to-be-done

STEP 3: PROPOSE THE AI APPROACH
─────────────────
"Given these constraints, I'd recommend..."
- LLM / RAG / Agent / Fine-tuned — explain WHY
- Architecture overview (keep it simple)
- Data requirements

STEP 4: DESIGN FOR FAILURE
─────────────────
"The key failure modes I'd design around are..."
- Hallucination mitigation
- Edge case handling
- Human-in-the-loop for high-stakes decisions
- Graceful degradation when AI fails

STEP 5: DEFINE METRICS
─────────────────
"I'd measure success with..."
- Primary metric (North Star)
- Quality metrics (accuracy, hallucination rate)
- Experience metrics (latency, user satisfaction)
- Business metrics (cost per inference, ROI)

STEP 6: PRIORITIZE & ROADMAP
─────────────────
"For the MVP, I'd focus on..."
- P0 features for launch
- What to defer
- How you'd iterate based on eval results
```

### Practice Questions (With Answer Outlines)

#### Q1: "Design an AI-powered email assistant for Gmail"

**Strong Answer Structure:**
```
CLARIFY: Consumer or enterprise? Read-only or can it send?

USER: Busy professionals who get 100+ emails/day

PROBLEM: Users spend 2+ hours/day processing email.
         The job-to-be-done is "help me get to inbox zero faster."

AI APPROACH: 
- LLM for summarization + draft responses
- RAG over user's email history for personalized style
- Agent capabilities for scheduling, follow-ups

FAILURE MODES:
- Sending wrong email → NEVER auto-send without confirmation
- Misunderstanding context → Confidence scores on drafts
- Privacy concerns → Process locally or encrypted

METRICS:
- North Star: Time spent in inbox (reduce by 50%)
- Quality: Draft acceptance rate (target 70%)
- Safety: 0 emails sent without user approval
- Cost: < $0.01 per email processed

MVP:
- Phase 1: Email summarization only (lowest risk)
- Phase 2: Draft suggestions (medium risk, high value)
- Phase 3: Auto-scheduling (agent capability)
```

#### Q2: "How would you improve ChatGPT for enterprise customers?"

**Key Points to Hit:**
- **Security/Compliance**: SSO, data residency, audit logs
- **Customization**: Fine-tuning on company data, brand voice
- **Governance**: Admin controls, usage policies, content filters
- **Integration**: API, Slack, Teams, existing workflows
- **Evaluation**: Enterprise-grade evals, SLA guarantees
- **Metrics**: Adoption rate, task completion, cost per seat, ROI

#### Q3: "Would you ship a product with a 5% hallucination rate?"

**See Phase 3 for the complete framework. Key:**
- Never say a flat yes or no
- Always ask "hallucination about WHAT?"
- Introduce the Risk = Probability × Impact framework
- Discuss mitigation strategies
- Show you can make nuanced decisions

---

## Pillar 2: Technical Literacy

### Key Topics You Must Be Able to Discuss

#### Topic 1: Model Selection
```
Interviewer: "How would you choose between GPT-4 and an open-source model?"

Your Framework:
┌────────────────┬────────────────┬────────────────┐
│   Dimension    │  Proprietary   │  Open Source    │
│                │  (GPT-4, etc.) │  (Llama, etc.) │
├────────────────┼────────────────┼────────────────┤
│ Performance    │ Usually better │ Close, improving│
│ Cost           │ Pay per token  │ Hosting costs  │
│ Privacy        │ Data leaves    │ Full control   │
│ Customization  │ Limited        │ Full access    │
│ Speed to market│ Fast (API)     │ Slower (setup) │
│ Compliance     │ Depends on ToS │ Full ownership │
└────────────────┴────────────────┴────────────────┘

My recommendation depends on:
1. Data sensitivity → High = open source
2. Speed to market → Urgent = proprietary API
3. Budget → Limited = smaller open-source model
4. Scale → High volume = open source (lower marginal cost)
```

#### Topic 2: Evaluation Strategy
```
Interviewer: "How would you know if your AI chatbot is performing well?"

Your Answer:
"I'd build a three-layer evaluation system:

Layer 1: AUTOMATED EVALS (continuous)
- Deterministic checks: format, length, keyword compliance
- Model-based scoring: faithfulness, relevance, coherence
- Run on every deployment + daily sample

Layer 2: HUMAN REVIEW (weekly)
- Sample 100 conversations
- Expert raters score on 5-point rubric
- Calibrate with automated scores

Layer 3: PRODUCTION METRICS (real-time)
- Task completion rate
- User satisfaction (thumbs up/down)
- Escalation rate to human support
- Latency and cost tracking

I'd set alert thresholds and investigate any metric 
that drops below baseline."
```

#### Topic 3: Data Quality
```
Interviewer: "The model is underperforming. What do you investigate?"

Your Systematic Approach:
1. DATA → Is the training/retrieval data accurate and up-to-date?
2. PROMPT → Is the system prompt clear and well-structured?
3. RETRIEVAL → (If RAG) Are we finding the right documents?
4. MODEL → Is this the right model for the task?
5. CONTEXT → Is the context window being exceeded?
6. DRIFT → Has user behavior or data distribution changed?

"I'd work through this checklist systematically, 
starting with data quality since that's the most 
common root cause."
```

---

## Pillar 3: Execution & Trade-offs

### Common Trade-off Questions

#### "We have limited engineering resources. How do you prioritize?"
```
Framework:
1. IMPACT × CONFIDENCE / EFFORT (RICE)
2. Focus on the CORE loop first
3. What's the biggest risk to address?
4. What generates the most learning?
5. Can we use AI tools to reduce effort?

Example answer:
"I'd prioritize based on learning velocity. In an AI product,
the fastest path to improvement is data + evals. So I'd ship 
an MVP, set up an eval framework, and use the results to 
inform what to build next — rather than guessing what 
features to invest in."
```

#### "Your AI feature is getting negative user reviews. What do you do?"
```
1. TRIAGE: Categorize complaints (accuracy? speed? UX? privacy?)
2. DATA: Pull quantitative metrics alongside qualitative feedback
3. ROOT CAUSE: Use the debugging checklist (data → prompt → model)
4. QUICK WIN: What can we fix THIS WEEK?
5. COMMUNICATE: Be transparent with users about improvements
6. LONG TERM: Update evals to catch this category of failure
```

#### "Engineering wants to use the latest model. Sales wants the cheapest. What do you do?"
```
"This is a classic quality-cost-speed trade-off. Here's how I'd approach it:

1. QUANTIFY the actual performance difference (run evals on both)
2. CALCULATE the cost delta at production scale
3. IDENTIFY which use cases NEED the better model and which don't
4. PROPOSE a hybrid approach: expensive model for complex queries,
   cheaper model for simple ones (model routing)
5. TEST with users: Does the quality difference actually affect
   user satisfaction?

The answer is almost never 'always use the best' or 'always use 
the cheapest' — it's about matching model capability to task 
complexity."
```

---

## Pillar 4: Vibe Coding / Prototyping

### What to Expect
Some companies now include a round where you use AI tools to build a working prototype in 30–60 minutes.

### How to Prepare
1. **Get comfortable with Cursor** — Practice building simple apps with AI assistance
2. **Know the common patterns** — Chat interface, form-based AI, dashboard
3. **Focus on demonstrating PM thinking** — Not code quality
4. **Narrate your decisions** — "I'm choosing to use RAG here because..."

### Practice Exercise
Set a 45-minute timer. Build a simple AI chat interface that:
- Takes user input
- Sends it to an LLM API
- Displays the response
- Shows a loading state

Use Cursor, Replit, or v0.dev. The goal is speed and decision-making, not perfection.

---

## Behavioral Interview — AI PM Edition

### STAR Format (Adapted for AI PM)

```
SITUATION: Set the context (company, product, scale)
TASK: What was your specific role and challenge?
ACTION: What did YOU do? (Focus on decisions and reasoning)
RESULT: What happened? (Quantify impact)
REFLECTION: What did you learn? What would you do differently?
```

### Sample Behavioral Stories to Prepare

| Question Theme | Story to Prepare |
|:--|:--|
| "Tell me about a time you dealt with ambiguity" | A time you made product decisions with incomplete data |
| "Tell me about a failed experiment" | An A/B test or feature that didn't work — and what you learned |
| "How do you work with engineering?" | Collaboration on technical trade-offs |
| "How do you handle stakeholder disagreements?" | Navigating conflicting priorities |
| "Tell me about a data-driven decision" | Using metrics to pivot strategy |

### AI-Specific Behavioral Questions
1. "How have you used AI in your own workflow?"
2. "Tell me about a time you had to explain a technical AI concept to a non-technical stakeholder."
3. "Describe a situation where you had to balance product quality against speed of delivery."
4. "What AI products do you admire and why?"
5. "What's your 'point of view' on where AI products are heading?"

---

## Interview Day Checklist

### Before the Interview
- [ ] Research the company's AI products thoroughly
- [ ] Prepare 3 product teardowns relevant to the company
- [ ] Practice your "elevator pitch" (30 seconds about yourself)
- [ ] Review the job description — map your experience to each requirement
- [ ] Prepare 5 thoughtful questions to ask

### During the Interview
- [ ] Take 30 seconds to think before answering complex questions
- [ ] Always structure your answers (use numbered steps or frameworks)
- [ ] Acknowledge trade-offs — never give one-dimensional answers
- [ ] Use specific examples, not generic statements
- [ ] Show genuine curiosity about their AI challenges

### Common Mistakes to Avoid
| ❌ Don't | ✅ Do Instead |
|:--|:--|
| Jump straight to solutions | Start by clarifying the problem |
| Say "I'd use AI for everything" | Explain WHEN AI is and isn't the right solution |
| Give rehearsed STAR answers | Tell authentic stories with genuine reflection |
| Ignore trade-offs | Explicitly discuss what you'd sacrifice |
| Pretend you know everything | Say "I'd need to investigate..." and explain how |

---

## 📚 Free Resources

### Interview Prep Platforms
| Resource | Link | Features |
|:--|:--|:--|
| Exponent | [tryexponent.com](https://www.tryexponent.com/) | Mock interviews, frameworks (free tier) |
| HelloPM | [hellopm.co](https://hellopm.co/) | AI PM specific prep |
| Product Alliance (YouTube) | [youtube.com/@productalliancechannel](https://www.youtube.com/@productalliancechannel) | Product sense videos |
| Product Buds | [productbuds.co](https://productbuds.co/) | Find mock interview partners |

### Mock Interview Practice
- Do **2 mock interviews per week** minimum
- Record yourself and review for: structure, filler words, specificity
- Ask your practice partner for brutally honest feedback
- Focus on AI-specific questions, not just generic PM ones

---

## ✅ Phase 6 Assignments

### Assignment 1: Practice Product Sense (5 Questions)
Set a 5-minute timer for each. Record yourself answering:
1. "Design an AI feature for LinkedIn"
2. "How would you improve Google Translate using AI?"
3. "Design an AI-powered interview preparation tool"
4. "How would you build an AI content moderation system?"
5. "Design an AI shopping assistant for Amazon"

### Assignment 2: Prepare Your Behavioral Stories
Write out 5 STAR stories relevant to AI PM roles. Each should be 2 minutes when spoken aloud.

### Assignment 3: Mock Interview Marathon
Schedule 4 mock interviews in 2 weeks with different partners. After each, write down:
- What went well
- What I struggled with
- What I'll improve for next time
