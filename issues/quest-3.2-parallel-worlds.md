---
title: "[QUEST 3.2] Parallel Worlds"
labels: realm:3-orchestration, type:quest, difficulty:advanced, skill:agents, xp:250
milestone: "Realm 3: Orchestration"
---

## 🎯 Quest: Parallel Worlds

**Realm:** 3 - Orchestration
**Difficulty:** ⭐⭐⭐
**XP Reward:** 250
**Estimated Time:** 35-45 minutes

---

### 📖 The Story

> *Time is precious. While one soldier scouts the north, another can scout the south. Learn to dispatch multiple agents simultaneously, multiplying your effectiveness and conquering tasks that would take hours in mere minutes.*

---

### 🎓 Learning Objectives

By completing this quest, you will:
- [ ] Understand parallel vs. sequential execution
- [ ] Identify tasks suitable for parallelization
- [ ] Launch multiple agents concurrently
- [ ] Measure time savings from parallelism

---

### 📋 Prerequisites

- [ ] Completed Quest 3.1: Agent Spawning
- [ ] A medium-to-large codebase (recommended: 50+ files)

---

### 🗺️ Quest Steps

#### Phase 1: Sequential Baseline

**Mission:** Establish how long tasks take sequentially.

**Step 1:** Time a multi-part task done sequentially:
> "I need you to do these three things, one at a time:
> 1. Find all TODO comments in the codebase
> 2. List all exported functions from the main modules
> 3. Identify all external API calls
>
> Do them in order and tell me when each is complete."

**Record:** Approximate time for all three: _____ minutes

---

#### Phase 2: Parallel Execution

**Mission:** See the same tasks run in parallel.

**Step 1:** Request parallel execution:
> "Now do these three tasks IN PARALLEL using multiple agents:
> 1. Find all TODO comments in the codebase
> 2. List all exported functions from the main modules
> 3. Identify all external API calls
>
> Launch agents for each simultaneously."

**Record:** Approximate time with parallelism: _____ minutes

**Calculate:** Speedup factor: _____x faster

---

#### Phase 3: Dependency Awareness

**Mission:** Understand when parallelism works and when it doesn't.

**Experiment A: Independent tasks (can parallelize)**
> "In parallel:
> - Search for all error handling patterns
> - Find all database queries
> - List all route handlers"

These have no dependencies—perfect for parallel execution.

**Experiment B: Dependent tasks (must be sequential)**
> "First read the main config file, then based on what you find, search for where those config values are used."

Task 2 depends on Task 1's results—must be sequential.

**Step 2:** Ask Claude to explain:
> "Explain why some tasks can run in parallel and others can't. Give me examples from what we just did."

---

#### Phase 4: Background Agents

**Mission:** Learn to run agents in the background.

**Step 1:** Start a long-running task in background:
> "Run a thorough security audit of this codebase in the background. I want to continue working while it runs."

**Step 2:** While it runs, do other work:
> "While that runs, help me understand the main entry point of this application."

**Step 3:** Check on the background task:
> "What's the status of the security audit?"

---

### ✅ Completion Criteria

**To complete this quest, reply to this issue with:**

1. **Speed Comparison:** Your sequential vs. parallel times for the 3-task exercise
2. **Dependency Example:** One example of tasks that CAN'T be parallelized and why
3. **Background Task:** Did you successfully run a task in background? What was the experience?
4. **Strategy:** When will you use parallelism in your daily work?

---

### 💡 Hints

<details>
<summary>🔑 Hint 1: Signaling Parallel Intent</summary>

Claude is more likely to parallelize when you:
- Say "in parallel" or "simultaneously"
- Present tasks as a numbered list
- Make clear the tasks are independent

Example:
> "Run these three searches in parallel..."
</details>

<details>
<summary>🔑 Hint 2: Recognizing Independent Tasks</summary>

Tasks are independent when:
- They don't share data
- One doesn't need results from another
- They touch different files/areas

Tasks are dependent when:
- "Based on what you find..."
- "After you do X, then do Y..."
- Results of one inform the other
</details>

<details>
<summary>🔑 Hint 3: Background Task Management</summary>

To run in background: "...in the background"
To check status: "What's the status of [task]?"
To get results: "Show me the results of [task]"

Background tasks keep running while you work on other things.
</details>

---

### ⭐ Bonus Challenges (+50 XP each)

- [ ] **Maximum Parallelism:** Find a task where 5+ agents can work simultaneously (+50 XP)
- [ ] **Pipeline Pattern:** Create a workflow where parallel results feed into a final synthesis (+50 XP)
- [ ] **Time Tracking:** Measure exact time savings on a real task you care about (+50 XP)

---

### 📚 Resources

- [Parallel Execution Guide](https://docs.anthropic.com/claude-code/parallel)
- [Background Tasks](https://docs.anthropic.com/claude-code/background)

---

### 🎖️ Quest Complete?

Post your completion proof above, then proceed to **Quest 3.3: Memory & Context**!
