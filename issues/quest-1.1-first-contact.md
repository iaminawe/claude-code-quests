---
title: "[QUEST 1.1] First Contact"
labels: realm:1-foundations, type:quest, difficulty:beginner, skill:tools, xp:100, good first issue
milestone: "Realm 1: Foundations"
---

## 🎯 Quest: First Contact

**Realm:** 1 - Foundations
**Difficulty:** ⭐
**XP Reward:** 100
**Estimated Time:** 15-20 minutes

---

### 📖 The Story

> *You stand at the threshold of a new way of building software. Before you lies a powerful companion—an AI that can read, write, and understand code alongside you. But first, you must establish the connection...*

---

### 🎓 Learning Objectives

By completing this quest, you will:
- [ ] Install and configure Claude Code
- [ ] Start your first interactive session
- [ ] Successfully have Claude create a file for you
- [ ] Understand the basic interaction model

---

### 📋 Prerequisites

- [ ] Node.js 18+ installed (`node --version`)
- [ ] Terminal/command line access
- [ ] Anthropic API key OR Claude Pro subscription

---

### 🗺️ Quest Steps

#### Step 1: Installation

Open your terminal and run:

```bash
npm install -g @anthropic-ai/claude-code
```

If you encounter permission errors, try:
```bash
npm install -g @anthropic-ai/claude-code --prefix ~/.local
```

#### Step 2: Verify Installation

```bash
claude --version
```

You should see version output like `claude-code v1.x.x`

#### Step 3: Start Your First Session

Navigate to a folder where you have write permissions:

```bash
cd ~/Desktop
claude
```

You'll see Claude Code start up and await your input.

#### Step 4: The Introduction

Type your first message:

> "Who are you and what can you do?"

Read Claude's response carefully. This is your companion for the journey ahead. Notice:
- What capabilities does Claude mention?
- What tools does it say it has access to?

#### Step 5: First Creation

Now ask Claude to create something:

> "Create a file called hello-quest.txt that contains the text 'I completed my first quest with Claude Code!'"

Watch as Claude:
1. Decides which tool to use
2. Creates the file
3. Confirms success

#### Step 6: Verification

Check that the file exists:

```bash
cat hello-quest.txt
```

Or ask Claude: "Read back the file you just created"

---

### ✅ Completion Criteria

**To complete this quest, reply to this issue with:**

1. **Screenshot or paste** of your Claude session showing the file creation
2. **Contents** of your `hello-quest.txt` file
3. **Reflection answer:** What surprised you most about the interaction?

---

### 💡 Hints

<details>
<summary>🔑 Hint 1: Authentication Issues</summary>

If prompted for authentication, you have two options:

**Option A: API Key**
```bash
export ANTHROPIC_API_KEY=sk-ant-your-key-here
claude
```

**Option B: Login**
```bash
claude login
```
Follow the prompts to authenticate with your Anthropic account.
</details>

<details>
<summary>🔑 Hint 2: Permission Denied</summary>

Claude needs permission to write files. If you see permission errors:
- Make sure you're in a folder you own (Desktop, Documents, home directory)
- When Claude asks for permission to use tools, type `y` to approve
- You can also start with `claude --dangerously-skip-permissions` for testing (not recommended for real work)
</details>

<details>
<summary>🔑 Hint 3: Nothing Happening?</summary>

- Make sure you press Enter after typing your message
- Check that your terminal is focused
- Try typing `/help` to see available commands
</details>

---

### ⭐ Bonus Challenges (+50 XP each)

- [ ] **Explorer:** Ask Claude "What directory am I currently in?" (+50 XP)
- [ ] **Tool Detective:** Ask Claude "What tools do you have available?" and list at least 5 (+50 XP)
- [ ] **Round Trip:** Ask Claude to read the file it created back to you (+50 XP)

---

### 📚 Resources

- [Claude Code Documentation](https://docs.anthropic.com/claude-code)
- [Getting Started Guide](https://docs.anthropic.com/claude-code/getting-started)

---

### 🎖️ Quest Complete?

Once you've posted your completion proof above, you can:
1. Close this issue (self-verified) OR
2. Wait for a maintainer to verify and close

Then proceed to **Quest 1.2: The Conversation**!
