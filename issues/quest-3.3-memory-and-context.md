---
title: "[QUEST 3.3] Memory & Context"
labels: realm:3-orchestration, type:quest, difficulty:advanced, skill:prompting, xp:250
milestone: "Realm 3: Orchestration"
---

## 🎯 Quest: Memory & Context

**Realm:** 3 - Orchestration
**Difficulty:** ⭐⭐⭐
**XP Reward:** 250
**Estimated Time:** 40-50 minutes

---

### 📖 The Story

> *Even the wisest advisor cannot remember everything. Conversations grow long, context fills to the brim, and memories must be managed carefully. Master the art of working within these constraints, and no task will be too large.*

---

### 🎓 Learning Objectives

By completing this quest, you will:
- [ ] Understand Claude's context window limits
- [ ] Recognize when context is getting full
- [ ] Use summarization to continue large tasks
- [ ] Structure work to minimize context usage

---

### 📋 Prerequisites

- [ ] Completed Quest 3.2: Parallel Worlds
- [ ] A large codebase (recommended: 100+ files) or willingness to simulate

---

### 🗺️ Quest Steps

#### Phase 1: Understanding Context

**What is context?**

Claude has a "context window"—the total amount of text it can consider at once. This includes:
- System instructions
- The conversation history
- Files that have been read
- Tool outputs

When context fills up, Claude must summarize to continue.

**Step 1:** Ask Claude about its context:
> "How much context do you have available? How full is your context right now?"

**Step 2:** Understand what uses context:
> "What actions use the most context? How can I be efficient?"

---

#### Phase 2: Watching Context Fill

**Mission:** See context limits in action.

**Step 1:** Start reading many files:
> "Read and summarize every Python file in this project" (or equivalent for your codebase)

**Watch for:**
- Initial files are read in full
- Eventually Claude may summarize or skip
- Warnings about context limits

**Step 2:** Check context status:
> "How full is your context now compared to when we started?"

---

#### Phase 3: Context-Efficient Patterns

**Mission:** Learn to work within limits.

**Pattern A: Targeted Reading**

Instead of:
> "Read all the files in src/"

Try:
> "What files in src/ are related to authentication? Just list them, don't read them yet."

Then:
> "Now read only the main authentication file"

**Pattern B: Summarize as You Go**

> "We've read a lot of files. Before we continue, summarize what we've learned so far so we can reference it without re-reading."

**Pattern C: Scoped Sessions**

For very large tasks, break into focused sessions:
1. Session 1: Explore authentication
2. Session 2: Explore database layer
3. Session 3: Plan integration

Each session starts fresh but with learned context files (CLAUDE.md).

---

#### Phase 4: Large Task Strategy

**Mission:** Complete a task that exceeds single-session context.

**Scenario:** Document all API endpoints in a large codebase.

**Step 1:** Break into phases:
> "Let's document all API endpoints, but work in phases. First, just list all the endpoint files and group them by category."

**Step 2:** Work through each category:
> "Now let's document the authentication endpoints in detail."

Then:
> "Summarize the auth endpoints we documented, then move to user management endpoints."

**Step 3:** Compile final output:
> "Based on our summaries, create a complete API documentation file."

---

### ✅ Completion Criteria

**To complete this quest, reply to this issue with:**

1. **Context Observation:** What happened when you read many files? Any warnings or behaviors?
2. **Efficiency Pattern:** Which context-efficient pattern do you find most useful?
3. **Large Task Strategy:** Describe how you'd approach a task too large for one session
4. **Reflection:** How does understanding context change how you'll work with Claude?

---

### 💡 Hints

<details>
<summary>🔑 Hint 1: Context Warning Signs</summary>

You might be running low on context when:
- Claude's responses become shorter
- Claude asks to summarize before continuing
- You get explicit context warnings
- Claude "forgets" things from early in conversation
</details>

<details>
<summary>🔑 Hint 2: Saving Context</summary>

Ways to use less context:
- Read specific files, not entire directories
- Ask for summaries, not full details
- Use targeted grep instead of reading everything
- Let Claude decide what's relevant
</details>

<details>
<summary>🔑 Hint 3: Context Persists in Files</summary>

Write important information to files (CLAUDE.md, notes, etc.) rather than keeping it in conversation. Files can be re-read in new sessions; conversation cannot.
</details>

---

### ⭐ Bonus Challenges (+50 XP each)

- [ ] **Context Monitor:** Track your context usage across a real work session (+50 XP)
- [ ] **Compression Master:** Complete a 100+ file exploration without hitting limits (+50 XP)
- [ ] **Session Handoff:** Break a large task across multiple sessions effectively (+50 XP)

---

### 📚 Resources

- [Context Window Management](https://docs.anthropic.com/claude-code/context-window)
- [Working with Large Codebases](https://docs.anthropic.com/claude-code/large-codebases)

---

### 🎖️ Realm 3 Complete!

If you've finished all three quests (3.1, 3.2, 3.3), you've earned the **Commander Badge**! 🔮

**Total XP from Realm 3:** 700 XP (+ up to 450 bonus XP)

**Cumulative:** 1,800 XP

**Proceed to Realm 4: Integration** to connect Claude with external tools and services!
