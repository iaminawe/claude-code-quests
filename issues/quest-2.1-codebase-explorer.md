---
title: "[QUEST 2.1] Codebase Explorer"
labels: realm:2-navigation, type:quest, difficulty:intermediate, skill:navigation, xp:200
milestone: "Realm 2: Navigation"
---

## 🎯 Quest: Codebase Explorer

**Realm:** 2 - Navigation
**Difficulty:** ⭐⭐
**XP Reward:** 200
**Estimated Time:** 30-40 minutes

---

### 📖 The Story

> *A new codebase lies before you—unfamiliar territory with unknown structure. Like a cartographer mapping unexplored lands, you must learn to navigate efficiently. Your companion can see far and search fast. Learn to direct its gaze.*

---

### 🎓 Learning Objectives

By completing this quest, you will:
- [ ] Navigate an unfamiliar codebase efficiently
- [ ] Use exploration agents for deep searches
- [ ] Combine Glob and Grep for powerful queries
- [ ] Build a mental map of project structure

---

### 📋 Prerequisites

- [ ] Completed Realm 1 (Apprentice badge)
- [ ] The mystery codebase (see Setup)

---

### 🛠️ Setup

Clone and enter the mystery codebase:

```bash
cd /path/to/claude-code-quests/challenges/mystery-codebase
claude
```

This is a deliberately unfamiliar project. Your mission: understand it using only Claude Code.

---

### 🗺️ Quest Steps

#### Phase 1: High-Level Reconnaissance

**Mission:** Understand the project structure without reading every file.

**Step 1:** Ask Claude for an overview:
> "What kind of project is this? Give me a high-level summary of the structure."

Note: Claude will use Glob and Read to explore.

**Step 2:** Get the file tree:
> "Show me the directory structure of this project"

**Step 3:** Identify entry points:
> "What are the main entry points to this application?"

**Document your findings:**
- What type of project is this? ___________
- What language/framework? ___________
- How many main directories? ___________

---

#### Phase 2: Targeted Searches

**Mission:** Find specific information without knowing where it lives.

**Challenge A: Find the API endpoints**
> "Where are the API routes or endpoints defined in this project?"

What files contain route definitions? ___________

**Challenge B: Find the database models**
> "What database models or schemas exist? Show me where they're defined."

What entities/tables does this app have? ___________

**Challenge C: Find authentication logic**
> "How does this application handle authentication? Find the relevant code."

What authentication method is used? ___________

**Challenge D: Find configuration**
> "Where is the application configuration stored? Environment variables, config files, etc."

Where is config managed? ___________

---

#### Phase 3: Deep Dive

**Mission:** Understand how a specific feature works end-to-end.

Pick ONE feature from what you discovered (e.g., user authentication, a specific API endpoint) and ask:

> "Trace through how [feature] works from start to finish. Show me the code flow."

Claude should walk you through multiple files showing how data flows through the system.

---

#### Phase 4: The Exploration Agent

**Mission:** Use an exploration agent for comprehensive analysis.

For complex exploration, Claude can spawn specialized agents:

> "Do a thorough exploration of how error handling works throughout this codebase. Check all the different ways errors are caught, logged, and returned to users."

Notice how Claude might use a Task agent to explore multiple areas in parallel.

---

### ✅ Completion Criteria

**To complete this quest, reply to this issue with:**

1. **Project Summary:** What type of project is this? (1-2 sentences)
2. **Architecture Notes:** List the main components/directories and their purposes
3. **Feature Trace:** For your Phase 3 deep dive, describe the code flow in 3-5 steps
4. **Search Log:** Which combination of tools was most useful for exploration?

---

### 💡 Hints

<details>
<summary>🔑 Hint 1: Start Broad, Then Narrow</summary>

Good exploration follows a funnel:
1. Directory structure (broad)
2. File types and organization (medium)
3. Specific files of interest (narrow)
4. Specific functions or lines (precise)

Don't jump to reading every file—let Claude guide you to what matters.
</details>

<details>
<summary>🔑 Hint 2: Use Questions, Not Commands</summary>

Instead of:
> "Grep for 'database'"

Try:
> "How does this application connect to the database?"

Claude will figure out the best way to find that information.
</details>

<details>
<summary>🔑 Hint 3: The Explore Agent</summary>

For complex exploration, you can explicitly request an exploration agent:

> "Use your exploration capabilities to map out all the middleware in this application"

This spawns a dedicated agent that does deep, systematic exploration.
</details>

---

### ⭐ Bonus Challenges (+50 XP each)

- [ ] **Dependency Detective:** Ask Claude to identify all external dependencies and explain what each does (+50 XP)
- [ ] **Security Scout:** Ask Claude to find potential security concerns in the codebase (+50 XP)
- [ ] **Documentation Gap:** Find something in the code that should be documented but isn't (+50 XP)

---

### 📚 Resources

- [Effective Code Navigation](https://docs.anthropic.com/claude-code/navigation)
- [Using Exploration Agents](https://docs.anthropic.com/claude-code/agents)

---

### 🎖️ Quest Complete?

Post your completion proof above, then proceed to **Quest 2.2: Context Mastery**!
