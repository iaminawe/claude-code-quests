---
title: "[QUEST 3.1] Agent Spawning"
labels: realm:3-orchestration, type:quest, difficulty:intermediate, skill:agents, xp:200
milestone: "Realm 3: Orchestration"
---

## 🎯 Quest: Agent Spawning

**Realm:** 3 - Orchestration
**Difficulty:** ⭐⭐
**XP Reward:** 200
**Estimated Time:** 30-40 minutes

---

### 📖 The Story

> *A commander doesn't fight alone. They dispatch scouts, deploy specialists, and coordinate forces. Your AI companion can summon helpers—specialized agents for specific tasks. Learn to command this army.*

---

### 🎓 Learning Objectives

By completing this quest, you will:
- [ ] Understand the Task tool and subagent types
- [ ] Know when to spawn agents vs. handle directly
- [ ] Direct Explore agents for research tasks
- [ ] Monitor agent progress and interpret results

---

### 📋 Prerequisites

- [ ] Completed Realm 2 (Explorer badge)
- [ ] A codebase to explore (any medium-sized project)

---

### 🗺️ Quest Steps

#### Phase 1: Understanding Agents

**What are agents?**

Claude Code can spawn specialized sub-agents using the Task tool:

| Agent Type | Purpose | Best For |
|------------|---------|----------|
| `Explore` | Fast codebase exploration | Finding files, searching patterns, answering questions |
| `Plan` | Architecture and planning | Designing implementation strategies |
| `Bash` | Command execution | Git operations, build tasks |
| `general-purpose` | Multi-step autonomous tasks | Complex research, multi-file analysis |

**Step 1:** Ask Claude about its agent capabilities:
> "What types of agents can you spawn? Explain when you'd use each one."

---

#### Phase 2: Your First Agent

**Mission:** Spawn an Explore agent.

**Step 1:** Give Claude a research task:
> "Do a thorough exploration of this codebase to understand the testing setup. Find all test files, identify the testing framework, and document the test conventions used."

**Observe:** Claude should spawn an Explore agent. Watch for:
- "Launching agent..." messages
- The agent working autonomously
- Results being returned

**Step 2:** Ask about what happened:
> "Did you use an agent for that? How did it help?"

---

#### Phase 3: Directed Agent Use

**Mission:** Explicitly request different agent types.

**Experiment A: Explore Agent**
> "Use an exploration agent to find all the places in this codebase where environment variables are read or used."

**Experiment B: Plan Agent**
> "Use a planning agent to design how we could add a caching layer to this application. Don't implement it, just create a plan."

**Experiment C: Bash Agent**
> "Use a bash agent to check the git history and tell me who the top 3 contributors are and what they've worked on."

**Compare:** How did each agent approach its task differently?

---

#### Phase 4: Agent Orchestration

**Mission:** See how complex tasks use multiple agents.

**Give Claude a complex task:**
> "I want to understand how data flows from the API to the database in this application. Trace a complete request lifecycle for creating a new user. This will require exploring multiple files and understanding the architecture."

**Watch for:**
- Multiple agents being spawned
- Parallel vs. sequential execution
- How results are synthesized

---

### ✅ Completion Criteria

**To complete this quest, reply to this issue with:**

1. **Agent Log:** List 3 different agents you spawned and what task each performed
2. **Best Fit:** Which agent type was most useful for your codebase? Why?
3. **Observation:** What did you notice about how agents work differently than direct Claude responses?
4. **Reflection:** When would you explicitly request an agent vs. letting Claude decide?

---

### 💡 Hints

<details>
<summary>🔑 Hint 1: Signs an Agent Was Used</summary>

You'll know an agent was spawned when you see:
- "Launching agent..." or similar message
- A pause while the agent works
- Comprehensive results that would take many tool calls

Claude often spawns agents automatically for complex tasks.
</details>

<details>
<summary>🔑 Hint 2: When to Request Specific Agents</summary>

**Request Explore** when:
- You want comprehensive search across many files
- The task is exploratory (finding, not changing)

**Request Plan** when:
- You want architecture decisions documented
- You're not ready to implement yet

**Let Claude decide** when:
- The task is straightforward
- You're not sure which agent fits
</details>

<details>
<summary>🔑 Hint 3: Agent Results</summary>

Agents return their findings to Claude, who then summarizes for you. If you want more detail:
> "Can you show me more details from what the agent found?"

Or:
> "What specific files did the agent look at?"
</details>

---

### ⭐ Bonus Challenges (+50 XP each)

- [ ] **Agent Comparison:** Give the same task to two different agent types and compare results (+50 XP)
- [ ] **Complex Orchestration:** Find a task that requires Claude to use 3+ agents (+50 XP)
- [ ] **Agent Limits:** Find something agents can't do well and understand why (+50 XP)

---

### 📚 Resources

- [Task Agents Documentation](https://docs.anthropic.com/claude-code/agents)
- [Agent Types Reference](https://docs.anthropic.com/claude-code/agents/types)

---

### 🎖️ Quest Complete?

Post your completion proof above, then proceed to **Quest 3.2: Parallel Worlds**!
