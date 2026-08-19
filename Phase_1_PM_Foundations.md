# Phase 1 — PM Foundations (Week 1–2)
## Complete Study Guide: From Zero to PM-Ready

---

## 🗓️ Week 1: Core PM Thinking

### Day 1–2: What Does a PM Actually Do?

#### The PM's Core Job
A Product Manager is the person responsible for **why** a product exists and **what** it should become. You don't code it (that's engineering), you don't sell it (that's sales), and you don't market it (that's marketing). You make the **decisions** about what to build, for whom, and why — backed by data and user insight.

#### The Three Pillars of PM Work
```
        ┌─────────────┐
        │   BUSINESS   │
        │  Viability   │
        └──────┬───────┘
               │
    ┌──────────┼──────────┐
    │          │          │
┌───▼───┐           ┌───▼───┐
│  USER  │           │  TECH  │
│Desira- │           │Feasi-  │
│bility  │           │bility  │
└────────┘           └────────┘
```

1. **Desirability** — Do users actually want this?
2. **Feasibility** — Can we build this with our resources?
3. **Viability** — Does this make business sense?

**Your job as PM is to sit at the intersection of all three.**

---

### Day 3–4: Problem Framing & User Research

#### The #1 PM Skill: Defining the Right Problem
Most failed products don't fail because of bad execution — they fail because they solved the wrong problem. 

#### Jobs-to-be-Done (JTBD) Framework
Instead of asking "What features do users want?", ask: **"What job is the user hiring this product to do?"**

**Template:**
```
When I [situation/context],
I want to [motivation/goal],
So I can [desired outcome].
```

**Example:**
```
When I'm commuting on the subway with no internet,
I want to listen to my curated music playlist,
So I can enjoy my commute without worrying about connectivity.
```
→ This led Spotify to build "Download for Offline" — not a faster streaming feature.

#### User Research Methods (Free Tools)

| Method | Best For | Free Tools |
|:--|:--|:--|
| **User Interviews** | Deep understanding of pain points | Google Meet, Zoom (free tier) |
| **Surveys** | Quantitative validation | Google Forms, Typeform (free) |
| **Competitor Analysis** | Understanding market gaps | G2, Capterra, Product Hunt |
| **Analytics Review** | Behavioral patterns | Google Analytics (free) |
| **Usability Testing** | UX validation | Maze (free tier), manual testing |

#### 5 Whys Technique
Don't stop at the surface problem. Keep asking "Why?" until you reach the root cause.

```
Problem: Users are churning after 7 days.
Why? → They're not finding value in the product.
Why? → They don't complete the onboarding flow.
Why? → The onboarding has 12 steps.
Why? → We tried to show every feature at once.
Why? → We never validated which features matter most to new users.
ROOT CAUSE: No user research on first-time experience priorities.
```

---

### Day 5–7: Metrics & North Star Framework

#### What is a North Star Metric?
A single metric that captures the core value your product delivers to users. Every team, feature, and sprint should ultimately ladder up to this.

#### Examples of North Star Metrics

| Company | North Star Metric | Why |
|:--|:--|:--|
| **Spotify** | Time spent listening | Reflects engagement and value |
| **Airbnb** | Nights booked | Direct measure of marketplace success |
| **Slack** | Messages sent in a team | Indicates real adoption, not just sign-ups |
| **Netflix** | Viewing hours per subscriber | Shows content is valued |
| **Duolingo** | Daily active learners | Measures habit formation |

#### Metric Trees
Break your North Star into actionable sub-metrics:

```
North Star: Monthly Active Users (MAU)
├── New User Acquisition
│   ├── Organic sign-ups
│   ├── Paid acquisition
│   └── Referral sign-ups
├── Activation Rate
│   ├── Onboarding completion %
│   └── First value moment reached %
├── Retention
│   ├── Day 1 retention
│   ├── Day 7 retention
│   └── Day 30 retention
└── Resurrection
    └── Churned users returning
```

#### AARRR (Pirate Metrics) Framework

| Stage | Question | Example Metric |
|:--|:--|:--|
| **Acquisition** | How do users find us? | Website visits, app installs |
| **Activation** | Do they have a great first experience? | Onboarding completion rate |
| **Retention** | Do they come back? | Day 7/30 retention |
| **Revenue** | Do they pay? | Conversion rate, ARPU |
| **Referral** | Do they tell others? | NPS, viral coefficient |

---

## 🗓️ Week 2: PM Execution Skills

### Day 8–9: Writing a PRD (Product Requirements Document)

#### PRD Template

```markdown
# PRD: [Feature Name]

## 1. Overview
**Author:** [Your name]
**Date:** [Date]
**Status:** Draft / In Review / Approved

## 2. Problem Statement
[What problem are we solving? For whom? Use data and user quotes.]

## 3. Goals & Success Metrics
| Goal | Metric | Target |
|:--|:--|:--|
| [Goal 1] | [How you'll measure] | [Target value] |
| [Goal 2] | [How you'll measure] | [Target value] |

## 4. User Stories
- As a [user type], I want to [action], so that [benefit].
- As a [user type], I want to [action], so that [benefit].

## 5. Requirements
### Must Have (P0)
- [Requirement 1]
- [Requirement 2]

### Should Have (P1)
- [Requirement 1]

### Nice to Have (P2)
- [Requirement 1]

## 6. Design
[Link to mockups / wireframes]

## 7. Technical Considerations
[Dependencies, constraints, risks]

## 8. Timeline
| Milestone | Date |
|:--|:--|
| Design complete | [Date] |
| Dev complete | [Date] |
| QA complete | [Date] |
| Launch | [Date] |

## 9. Open Questions
- [Question 1]
- [Question 2]
```

---

### Day 10–11: Prioritization Frameworks

#### RICE Framework

| Factor | Definition | Scoring |
|:--|:--|:--|
| **R**each | How many users will this impact? | Number of users per quarter |
| **I**mpact | How much will it impact each user? | 3=Massive, 2=High, 1=Medium, 0.5=Low, 0.25=Minimal |
| **C**onfidence | How confident are we in our estimates? | 100%=High, 80%=Medium, 50%=Low |
| **E**ffort | How many person-months? | Number of person-months |

**Score = (Reach × Impact × Confidence) / Effort**

#### Example: Prioritizing 3 Features

| Feature | Reach | Impact | Confidence | Effort | RICE Score |
|:--|:--|:--|:--|:--|:--|
| Dark mode | 50,000 | 0.5 | 90% | 2 | **11,250** |
| AI search | 30,000 | 3 | 60% | 4 | **13,500** ✅ |
| Export PDF | 10,000 | 1 | 80% | 1 | **8,000** |

→ AI search wins despite lower reach because of high impact.

#### ICE Framework (Faster, Lighter)

| Factor | Question |
|:--|:--|
| **I**mpact | How impactful will this be? (1–10) |
| **C**onfidence | How confident am I? (1–10) |
| **E**ase | How easy is this to build? (1–10) |

**Score = Impact × Confidence × Ease**

#### Opportunity Scoring (Outcome-Driven Innovation)

| | Importance (1-10) | Satisfaction (1-10) | Opportunity |
|:--|:--|:--|:--|
| Find relevant content quickly | 9 | 3 | **HIGH** ✅ |
| Share content with team | 7 | 7 | Low |
| Customize dashboard | 5 | 8 | Low |

**Rule: High importance + Low satisfaction = Biggest opportunity**

---

### Day 12–13: Roadmapping

#### Outcome-Driven vs. Feature-Driven Roadmaps

| | Feature-Driven ❌ | Outcome-Driven ✅ |
|:--|:--|:--|
| **Focus** | "Build feature X by Q2" | "Improve activation rate by 20% in Q2" |
| **Flexibility** | Locked to specific features | Teams can explore best solutions |
| **Stakeholder value** | "Trust us, this is important" | "Here's the business outcome we're targeting" |

#### Now-Next-Later Roadmap (Recommended Format)

| Now (This Sprint) | Next (This Quarter) | Later (This Half) |
|:--|:--|:--|
| Specific, committed work | Planned but flexible | Directional, exploratory |
| "Build onboarding wizard" | "Improve D7 retention" | "Expand to enterprise segment" |

---

### Day 14: Stakeholder Management

#### Stakeholder Map

```
           HIGH INFLUENCE
                │
    ┌───────────┼───────────┐
    │  KEEP     │  MANAGE   │
    │SATISFIED  │  CLOSELY  │
    │           │           │
LOW─┼───────────┼───────────┼─HIGH
INT │           │           │ INTEREST
    │  MONITOR  │  KEEP     │
    │           │ INFORMED  │
    └───────────┼───────────┘
                │
           LOW INFLUENCE
```

#### RACI Matrix

| Task | Responsible | Accountable | Consulted | Informed |
|:--|:--|:--|:--|:--|
| Define requirements | PM | PM | Eng Lead, Design | Exec team |
| Design mockups | Designer | PM | PM, Users | Eng team |
| Build feature | Engineers | Eng Lead | PM | Stakeholders |
| Launch decision | PM | Exec | Legal, Marketing | Everyone |

---

## 📚 Free Resources — Complete List

### Courses & Reading
| Resource | Link | Time |
|:--|:--|:--|
| Lenny's Newsletter (Top 10 posts) | [lennysnewsletter.com](https://www.lennysnewsletter.com/) | 5 hrs |
| The Product Compass | [theproductcompass.com](https://www.theproductcompass.com/) | 3 hrs |
| Product School YouTube | [youtube.com/c/ProductSchoolSanFrancisco](https://www.youtube.com/c/ProductSchoolSanFrancisco) | 5 hrs |
| Shreyas Doshi Twitter/X threads | [@shreyas](https://twitter.com/shreyas) | 2 hrs |

### YouTube Videos (Watch in Order)
1. "What is Product Management?" — Product School
2. "How to Write a PRD" — Lenny Rachitsky
3. "RICE Prioritization Framework Explained" — Product School
4. "North Star Metric" — Reforge clips on YouTube
5. "How to Run a Sprint Planning" — The Product Folks

---

## ✅ Phase 1 Assignments

### Assignment 1: Write a PRD
**Scenario**: You are the PM for Spotify. Users complain that "Discover Weekly" playlists have become repetitive. Write a 1-page PRD to improve the feature.

**Requirements**:
- Clear problem statement with (hypothetical) data
- 2–3 user stories
- Success metrics with targets
- Prioritized requirements (P0/P1/P2)

### Assignment 2: Prioritize a Backlog
**Scenario**: You're the PM for a note-taking app. You have these 5 features in the backlog:
1. AI-powered auto-tagging
2. Collaborative editing
3. Dark mode
4. Export to PDF
5. Voice-to-text input

Use the RICE framework to score and rank them. Show your work.

### Assignment 3: Product Teardown (Non-AI)
Pick any product you use daily (e.g., Instagram, Google Maps, WhatsApp) and write a 1-page teardown:
- Who is the target user?
- What is their North Star metric?
- What are the top 3 features that drive the North Star?
- What would you improve and why?
