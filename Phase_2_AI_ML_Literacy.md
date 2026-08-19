# Phase 2 — AI & ML Literacy (Week 3–4)
## Complete Study Guide: Understanding AI Without Writing Code

---

## 🗓️ Week 3: How AI Actually Works

### Day 1–2: The Big Picture — What is AI?

#### AI Hierarchy (Know the Terminology)

```
┌─────────────────────────────────────────────┐
│            ARTIFICIAL INTELLIGENCE           │
│   Any system that mimics human intelligence  │
│                                              │
│   ┌─────────────────────────────────────┐   │
│   │        MACHINE LEARNING              │   │
│   │  Systems that learn from data        │   │
│   │                                      │   │
│   │   ┌─────────────────────────────┐   │   │
│   │   │      DEEP LEARNING           │   │   │
│   │   │  Neural networks with many   │   │   │
│   │   │  layers (transformers, etc.) │   │   │
│   │   │                              │   │   │
│   │   │  ┌───────────────────────┐  │   │   │
│   │   │  │  GENERATIVE AI        │  │   │   │
│   │   │  │  Creates new content  │  │   │   │
│   │   │  │  (LLMs, image gen)    │  │   │   │
│   │   │  └───────────────────────┘  │   │   │
│   │   └─────────────────────────────┘   │   │
│   └─────────────────────────────────────┘   │
└─────────────────────────────────────────────┘
```

#### Types of Machine Learning (PM-Friendly Explanations)

| Type | What It Does | Real Example | PM Decision |
|:--|:--|:--|:--|
| **Supervised Learning** | Learns from labeled examples | Spam detection (this email = spam / not spam) | You need labeled training data — how will you get it? |
| **Unsupervised Learning** | Finds hidden patterns in data | Customer segmentation | Useful for discovery, but results need human interpretation |
| **Reinforcement Learning** | Learns by trial-and-error with rewards | AlphaGo, robotics | Long training time, but can solve complex strategy problems |
| **Generative AI** | Creates new content (text, images, code) | ChatGPT, DALL-E, Copilot | The 2026 frontier — this is where most AI PM roles are |

---

### Day 3–4: Large Language Models (LLMs) — Deep Dive

#### What is an LLM?
An LLM is a neural network trained on massive amounts of text data. It learns patterns in language and can generate human-like text. Think of it as an incredibly sophisticated **autocomplete** — it predicts the most likely next word, thousands of times, to produce coherent responses.

#### Key LLM Concepts Every PM Must Know

| Concept | Plain English Explanation | Why PMs Care |
|:--|:--|:--|
| **Tokens** | Words broken into chunks (e.g., "understanding" = "under" + "standing") | Tokens = cost. More tokens = higher API bills |
| **Context Window** | How much text the model can "see" at once (e.g., 128K tokens) | Limits how much info you can feed the model in one go |
| **Temperature** | Controls randomness: 0 = predictable, 1 = creative | Lower for factual tasks, higher for brainstorming |
| **Inference** | The process of the model generating a response | Each inference call costs money and takes time (latency) |
| **Hallucination** | When the model confidently generates false information | **THE biggest product risk in AI** — you must design for this |
| **System Prompt** | Instructions that tell the model how to behave | Your product's "personality" and guardrails |
| **Grounding** | Connecting model outputs to verified data sources | How you fight hallucinations |

#### The Major LLMs in 2026

| Model | Provider | Strengths | Common Use Cases |
|:--|:--|:--|:--|
| **GPT-4o / GPT-5** | OpenAI | Versatile, strong reasoning | General-purpose, coding, content |
| **Claude (Opus/Sonnet)** | Anthropic | Safety-focused, long context | Enterprise, analysis, coding |
| **Gemini (Ultra/Pro)** | Google | Multimodal, integrated with Google | Search, workspace, multimodal apps |
| **Llama 3** | Meta | Open-source, customizable | Self-hosted, privacy-sensitive apps |
| **Mistral** | Mistral AI | Efficient, European | Cost-sensitive, EU compliance |

#### How LLMs Actually Process Your Request

```
User Input → Tokenization → Model Processing → Token Generation → Output
    │              │               │                    │            │
 "Explain         Break into     Attention layers     Generate      "Quantum
  quantum         tokens:        process patterns     one token     computing
  computing"     [Explain]       and context          at a time     is a field
                 [quantum]                                          that uses..."
                 [computing]
```

**Key Insight for PMs:** The model doesn't "understand" — it predicts. This is why it can be confidently wrong (hallucinate). Your job is to design product guardrails around this limitation.

---

### Day 5–7: RAG, Agents & The Modern AI Stack

#### RAG (Retrieval-Augmented Generation)

**The Problem RAG Solves:**
LLMs only know what they were trained on (training cutoff). They don't know your company's internal docs, your user's data, or yesterday's news.

**How RAG Works:**

```
┌──────────┐     ┌───────────────┐     ┌─────────────┐     ┌──────────┐
│  User    │────▶│   Retriever   │────▶│   Context    │────▶│   LLM    │
│  Query   │     │  (Search your │     │  (Retrieved  │     │ Generates│
│          │     │   knowledge   │     │   relevant   │     │ grounded │
│          │     │   base)       │     │   docs)      │     │ response │
└──────────┘     └───────────────┘     └─────────────┘     └──────────┘
```

**Step-by-step:**
1. User asks: "What is our company's refund policy?"
2. **Retriever** searches your knowledge base and finds the refund policy document
3. Retrieved document is injected into the LLM's context window
4. LLM generates a response **grounded** in the actual document
5. Result: Accurate answer with citations, not a hallucination

#### Vector Databases (The Engine Behind RAG)

| Concept | Explanation |
|:--|:--|
| **Embedding** | Converting text into numerical vectors (arrays of numbers) that capture meaning |
| **Vector Database** | A specialized database that stores and searches these vectors efficiently |
| **Semantic Search** | Finding results by meaning, not just keyword matching |

**Example:** "How do I return an item?" and "What's the refund process?" have different keywords but similar meaning. Vector search finds both.

**Popular Vector Databases:** Pinecone, Chroma, Weaviate, Qdrant, pgvector

#### AI Agents — The 2026 Frontier

**What makes an Agent different from a chatbot?**

| Feature | Chatbot | AI Agent |
|:--|:--|:--|
| **Capability** | Answers questions | Takes actions |
| **Planning** | Single response | Multi-step reasoning |
| **Tools** | None | Can use APIs, databases, browsers |
| **Memory** | Limited to conversation | Can persist state across sessions |
| **Autonomy** | Responds to prompts | Can decide what to do next |

**Agent Architecture:**

```
┌─────────────────────────────────────────┐
│              AI AGENT                    │
│                                          │
│  ┌──────────┐  ┌──────────┐  ┌────────┐│
│  │   LLM    │  │ Planning │  │ Memory ││
│  │ (Brain)  │──│  Engine  │──│        ││
│  └──────────┘  └──────────┘  └────────┘│
│        │                                 │
│  ┌─────▼──────────────────────────────┐ │
│  │           TOOL USE                  │ │
│  │  ┌──────┐ ┌──────┐ ┌───────────┐  │ │
│  │  │Search│ │ APIs │ │ Databases │  │ │
│  │  └──────┘ └──────┘ └───────────┘  │ │
│  └────────────────────────────────────┘ │
└─────────────────────────────────────────┘
```

**Example Agent Workflow:**
```
User: "Book me the cheapest flight from Delhi to Bangalore next Friday"

Agent thinks: 
  1. I need to search flight options → [Uses flight search API]
  2. I need to compare prices → [Analyzes results]
  3. I need to book the cheapest one → [Uses booking API]
  4. I need to confirm with the user → [Generates confirmation]
```

---

## 🗓️ Week 4: The AI Product Stack & Trade-offs

### Day 8–9: Fine-Tuning vs. Prompting vs. RAG

This is one of the most important decisions an AI PM makes. Here's the decision matrix:

#### When to Use What

```
┌──────────────────────────────────────────────────┐
│                                                   │
│   Need private/real-time data?                    │
│   ├── YES → RAG                                   │
│   └── NO                                          │
│       ├── Need specialized behavior?              │
│       │   ├── YES → Fine-Tuning                   │
│       │   └── NO → Prompt Engineering             │
│       └── Need to control costs at scale?         │
│           ├── YES → Fine-Tuning (smaller model)   │
│           └── NO → Prompt Engineering             │
│                                                   │
└──────────────────────────────────────────────────┘
```

#### Detailed Comparison

| Dimension | Prompt Engineering | RAG | Fine-Tuning |
|:--|:--|:--|:--|
| **Cost to start** | $0 (just API calls) | Medium (vector DB setup) | High (compute + data prep) |
| **Time to deploy** | Minutes | Days | Weeks |
| **Data needed** | None | Knowledge base docs | 100s–1000s of examples |
| **Best for** | General tasks, prototyping | Private data, up-to-date info | Domain-specific behavior |
| **Hallucination risk** | High | Low (grounded in docs) | Medium |
| **Maintenance** | Update prompts | Update knowledge base | Retrain periodically |

**PM Rule of Thumb:**
> Start with **prompt engineering**. If that's not enough, add **RAG**. Only fine-tune when you have clear evidence that the other approaches can't meet your quality bar.

---

### Day 10–11: Cost, Latency & The PM Trade-off Triangle

#### The AI Product Trade-off Triangle

```
         QUALITY
           /\
          /  \
         /    \
        /      \
       / Pick 2 \
      /          \
     /____________\
  COST          SPEED
(cheaper)     (lower latency)
```

#### Understanding Costs

| Cost Component | What It Means | How to Optimize |
|:--|:--|:--|
| **Input tokens** | Charged per token sent to the model | Shorten prompts, use RAG to send only relevant context |
| **Output tokens** | Charged per token generated | Set max_tokens limits, design concise response formats |
| **Embedding costs** | Converting text to vectors (for RAG) | Batch processing, cache frequent queries |
| **Infrastructure** | Hosting, vector DB, monitoring | Use serverless where possible |

#### Latency Optimization for PMs

| Strategy | Impact | Trade-off |
|:--|:--|:--|
| **Use a smaller model** | 2–5x faster | Lower quality |
| **Streaming responses** | Feels instant (words appear one by one) | Same total time, better UX |
| **Caching** | Near-instant for repeated queries | Stale responses for dynamic content |
| **Prompt optimization** | Faster processing | Requires iteration |
| **Edge deployment** | Lower network latency | Higher infrastructure cost |

---

### Day 12–13: Responsible AI & Ethics

#### The 5 Pillars of Responsible AI

| Pillar | What It Means | PM Action |
|:--|:--|:--|
| **Fairness** | Model doesn't discriminate based on race, gender, etc. | Test with diverse datasets, audit for bias |
| **Transparency** | Users understand how AI decisions are made | Show confidence scores, explain reasoning |
| **Privacy** | User data is protected | Data minimization, don't train on PII |
| **Safety** | AI doesn't produce harmful content | Content filters, red-teaming, guardrails |
| **Accountability** | Clear ownership when AI makes errors | Human-in-the-loop for high-stakes decisions |

#### Real-World AI Ethics Failures (Case Studies)

| Incident | What Happened | PM Lesson |
|:--|:--|:--|
| Amazon hiring AI | Discriminated against women's resumes | Training data reflects historical bias |
| ChatGPT hallucinations in legal briefs | Lawyer cited fake cases generated by AI | Always verify AI output for critical use cases |
| Deepfake proliferation | AI-generated fake media used for fraud | Design content provenance and watermarking |

---

### Day 14: The Modern AI Product Stack

#### Architecture Overview

```
┌─────────────────────────────────────────────────────┐
│                    USER INTERFACE                     │
│  (Web app, mobile app, API, chat interface)          │
├─────────────────────────────────────────────────────┤
│                 APPLICATION LAYER                     │
│  (Prompt management, orchestration, caching)         │
├─────────────────────────────────────────────────────┤
│                   AI/ML LAYER                         │
│  ┌─────────┐  ┌───────────┐  ┌──────────────────┐  │
│  │  LLM    │  │  RAG      │  │  Agent Framework │  │
│  │ (GPT,   │  │ (Vector   │  │  (LangChain,     │  │
│  │  Claude, │  │  DB +     │  │   CrewAI,        │  │
│  │  Gemini) │  │  Embedder)│  │   AutoGen)       │  │
│  └─────────┘  └───────────┘  └──────────────────┘  │
├─────────────────────────────────────────────────────┤
│                  DATA LAYER                           │
│  (Training data, knowledge base, user feedback,      │
│   evaluation datasets, monitoring logs)              │
├─────────────────────────────────────────────────────┤
│               INFRASTRUCTURE                          │
│  (Cloud hosting, GPU compute, monitoring, CI/CD)     │
└─────────────────────────────────────────────────────┘
```

#### Key Tools in Each Layer

| Layer | Tools to Know |
|:--|:--|
| **LLM Providers** | OpenAI, Anthropic, Google, Meta (Llama), Mistral |
| **Orchestration** | LangChain, LlamaIndex, Semantic Kernel |
| **Vector Databases** | Pinecone, Chroma, Weaviate, Qdrant |
| **Agent Frameworks** | CrewAI, AutoGen, LangGraph |
| **Monitoring/Evals** | Langfuse, Weights & Biases, Arize, Braintrust |
| **Deployment** | Vercel AI SDK, Streamlit, Gradio, Modal |

---

## 📚 Free Resources — Complete List

### Must-Watch YouTube (In Order)
1. **3Blue1Brown — "But what is a neural network?"** — Best visual intro ever
2. **3Blue1Brown — "Attention in Transformers"** — How LLMs process language
3. **ByteByteGo — "How ChatGPT works"** — System architecture for PMs
4. **HelloPM — "AI Agents Explained for PMs"** — Agent architecture overview
5. **HelloPM — "RAG Explained Simply"** — RAG deep dive
6. **Fireship — "LLMs in 100 seconds"** — Quick refresher

### Must-Read Blogs
- [a16z — "Emerging Architectures for LLM Applications"](https://future.a16z.com/) — **READ THIS FIRST**
- [Chip Huyen — "Building LLM Applications for Production"](https://huyenchip.com/) — Production realities
- [Lenny's Newsletter — AI PM interviews](https://www.lennysnewsletter.com/)
- [HelloPM Substack](https://hellopm.substack.com/)

### Free Courses
| Course | Platform | Time |
|:--|:--|:--|
| AI for Everyone (Andrew Ng) | Coursera | 6 hrs |
| Fast.ai Practical Deep Learning | Fast.ai | 10+ hrs |
| HelloPM AI PM Course | HelloPM | 4 hrs |
| Prompt Engineering for Developers | DeepLearning.AI | 2 hrs |

---

## ✅ Phase 2 Assignments

### Assignment 1: AI Concept Map
Create a visual concept map connecting: LLMs, Tokens, Context Window, RAG, Vector Database, Embeddings, Agents, Fine-tuning, Hallucination, Evals. Draw arrows showing how they relate.

### Assignment 2: Cost Estimation Exercise
**Scenario**: You're building an AI chatbot that handles 10,000 customer queries/day. Each query uses ~500 input tokens and generates ~300 output tokens.

Calculate:
- Monthly token usage
- Monthly cost using GPT-4o pricing (~$2.50/1M input tokens, ~$10/1M output tokens)
- How would you reduce costs by 50%? List 3 strategies.

### Assignment 3: Build vs. Buy Decision
**Scenario**: Your company wants to add an AI summarization feature. Write a 1-page analysis comparing:
- Using OpenAI's API (buy)
- Fine-tuning an open-source model like Llama (build)
- Using a RAG approach with existing docs

Recommend one approach and explain why.
