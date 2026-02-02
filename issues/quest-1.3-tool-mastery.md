---
title: "[QUEST 1.3] Tool Mastery"
labels: realm:1-foundations, type:quest, difficulty:beginner, skill:tools, xp:200
milestone: "Realm 1: Foundations"
---

## 🎯 Quest: Tool Mastery

**Realm:** 1 - Foundations
**Difficulty:** ⭐⭐
**XP Reward:** 200
**Estimated Time:** 30-40 minutes

---

### 📖 The Story

> *A craftsperson is only as good as their understanding of their tools. Your AI companion wields many instruments—for reading, writing, searching, and executing. Know these tools, and you'll know what's possible.*

---

### 🎓 Learning Objectives

By completing this quest, you will:
- [ ] Understand the six core Claude Code tools
- [ ] Know when to use each tool appropriately
- [ ] Observe how Claude automatically selects tools
- [ ] Learn to guide tool selection when needed

---

### 📋 Prerequisites

- [ ] Completed Quest 1.2: The Conversation
- [ ] A codebase to explore (see Setup below)

---

### 🛠️ Setup: Get a Practice Codebase

You need a real codebase to explore. Choose one:

**Option A: Clone a sample project**
```bash
git clone https://github.com/expressjs/express.git ~/practice-codebase
cd ~/practice-codebase
claude
```

**Option B: Use your own project**
```bash
cd /path/to/your/project
claude
```

**Option C: Use the course challenge**
```bash
cd challenges/mystery-codebase
claude
```

---

### 🗺️ The Tool Arsenal

```
┌─────────────────────────────────────────────────────────────┐
│                     CLAUDE CODE TOOLS                       │
├─────────────────────────────────────────────────────────────┤
│  📖 READING                                                 │
│  ├── Read    → View contents of a specific file             │
│  ├── Glob    → Find files matching a pattern (*.py, etc)    │
│  └── Grep    → Search for text/patterns in files            │
├─────────────────────────────────────────────────────────────┤
│  ✏️  WRITING                                                 │
│  ├── Write   → Create a new file with content               │
│  └── Edit    → Modify specific parts of existing files      │
├─────────────────────────────────────────────────────────────┤
│  ⚡ EXECUTING                                                │
│  └── Bash    → Run terminal commands (git, npm, etc)        │
└─────────────────────────────────────────────────────────────┘
```

---

### 🗺️ Quest Steps: The Tool Challenge

Complete each mini-challenge. After each one, note which tool Claude used.

#### Challenge A: Read a File 📖

> "Show me the contents of package.json" (or README.md if no package.json)

**Expected tool:** `Read`
**Your observation:** Which tool did Claude use? ___________

---

#### Challenge B: Find Files 🔍

> "Find all JavaScript files in this project" (or .py files, etc.)

**Expected tool:** `Glob`
**Your observation:** Which tool did Claude use? ___________

---

#### Challenge C: Search Content 🎯

> "Where is the word 'error' used in this codebase?"

**Expected tool:** `Grep`
**Your observation:** Which tool did Claude use? ___________

---

#### Challenge D: Create a File ✨

> "Create a new file called LEARNING.md with the header '# My Learning Notes' and today's date"

**Expected tool:** `Write`
**Your observation:** Which tool did Claude use? ___________

---

#### Challenge E: Edit a File ✏️

> "In the LEARNING.md file, add a bullet point that says '- Completed the tool mastery quest'"

**Expected tool:** `Edit`
**Your observation:** Which tool did Claude use? ___________

---

#### Challenge F: Run a Command ⚡

> "Show me the git status of this project" (or "list all files in the current directory" if not a git repo)

**Expected tool:** `Bash`
**Your observation:** Which tool did Claude use? ___________

---

### 🔬 Deep Dive: Tool Selection

Now that you've seen the tools in action, try these experiments:

**Experiment 1: Ask Why**
> "For the last task, why did you choose to use [tool name]?"

**Experiment 2: Request Specific Tool**
> "Use the Read tool to show me the first 20 lines of [filename]"

**Experiment 3: Impossible Request**
> "Edit a file called nonexistent-file.txt"

What happens when the file doesn't exist?

---

### ✅ Completion Criteria

**To complete this quest, reply to this issue with:**

1. **Tool Log:** For challenges A-F, list which tool Claude used for each
2. **Match Rate:** How many matched your expectations? (e.g., "5/6 matched")
3. **Experiment 3 Result:** What happened when you tried to edit a nonexistent file?
4. **Reflection:** When would you use Grep vs Glob?

---

### 💡 Hints

<details>
<summary>🔑 Hint 1: Glob vs Grep Confusion</summary>

- **Glob** = find FILES by name pattern (`*.js`, `src/**/*.py`)
- **Grep** = find CONTENT inside files (search for text)

Think: Glob for "where are the files?" Grep for "where is this code?"
</details>

<details>
<summary>🔑 Hint 2: Read vs Grep</summary>

- **Read** = see entire file contents (or a portion)
- **Grep** = find specific lines matching a pattern

Use Read when you want to understand a file. Use Grep when looking for something specific across many files.
</details>

<details>
<summary>🔑 Hint 3: Edit vs Write</summary>

- **Write** = create new file OR completely overwrite existing
- **Edit** = change specific parts while keeping the rest

Edit is surgical. Write is wholesale replacement.
</details>

---

### ⭐ Bonus Challenges (+50 XP each)

- [ ] **Combo Move:** Ask Claude to "find all TODO comments in the codebase" (uses Grep) then "create a file listing them" (uses Write) (+50 XP)
- [ ] **Tool Explanation:** Ask Claude to explain the difference between Write and Edit with examples (+50 XP)
- [ ] **Tool Limits:** Find something Claude CAN'T do with its tools and note what it says (+50 XP)

---

### 📚 Resources

- [Claude Code Tools Reference](https://docs.anthropic.com/claude-code/tools)

---

### 🎖️ Realm 1 Complete!

If you've finished all three quests (1.1, 1.2, 1.3), you've earned the **Apprentice Badge**! 🎖️

**Total XP from Realm 1:** 450 XP (+ up to 450 bonus XP)

**Proceed to Realm 2: Navigation** to continue your journey!
