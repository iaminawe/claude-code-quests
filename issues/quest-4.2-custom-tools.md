---
title: "[QUEST 4.2] Custom Tools"
labels: realm:4-integration, type:quest, difficulty:advanced, skill:integration, xp:300
milestone: "Realm 4: Integration"
---

## 🎯 Quest: Custom Tools

**Realm:** 4 - Integration
**Difficulty:** ⭐⭐⭐
**XP Reward:** 300
**Estimated Time:** 50-70 minutes

---

### 📖 The Story

> *The greatest architects don't just use existing tools—they forge new ones. When the standard instruments can't serve your unique needs, create your own. Learn to extend Claude's capabilities with custom tools built for your specific workflows.*

---

### 🎓 Learning Objectives

By completing this quest, you will:
- [ ] Understand how Claude Code tools work internally
- [ ] Create a custom skill (slash command)
- [ ] Build reusable automation for your workflow
- [ ] Package tools for others to use

---

### 📋 Prerequisites

- [ ] Completed Quest 4.1: MCP Servers
- [ ] Familiarity with your preferred scripting language

---

### 🗺️ Quest Steps

#### Phase 1: Understanding Custom Tools

**What are custom tools?**

Claude Code supports several extension mechanisms:
- **Skills** - Slash commands that load specific instructions
- **Hooks** - Scripts that run on events (pre-commit, etc.)
- **MCP Tools** - Full protocol-based tool servers

**Step 1:** Ask Claude about extension options:
> "What ways can I extend Claude Code's capabilities? Explain skills, hooks, and MCP tools."

---

#### Phase 2: Create a Custom Skill

**Mission:** Build your first skill.

**Skills** are markdown files that get loaded when you invoke them. They're the simplest way to add capabilities.

**Step 1:** Plan your skill. Ideas:
- `/changelog` - Generate a changelog from git commits
- `/review` - Code review checklist
- `/deploy-check` - Pre-deployment verification
- `/docs` - Generate documentation

**Step 2:** Create the skill file structure:
```
skills/
└── my-skill/
    ├── SKILL.md      # Main skill definition
    └── icon.svg      # Optional icon
```

**Step 3:** Write your SKILL.md:
```markdown
---
name: Changelog Generator
description: Generate a changelog from recent git commits
---

# Changelog Generator

When invoked, follow these steps:

1. Get recent git commits since the last tag:
   ```bash
   git log $(git describe --tags --abbrev=0)..HEAD --oneline
   ```

2. Group commits by type (feat, fix, docs, etc.)

3. Generate a formatted changelog entry with:
   - Version number (ask user or increment)
   - Date
   - Grouped changes with descriptions

4. Output in Keep a Changelog format
```

**Step 4:** Test your skill:
> "/changelog"

---

#### Phase 3: Create a Workflow Hook

**Mission:** Automate a common task with hooks.

**Hooks** run automatically on specific events.

**Example: Pre-commit lint check**

Create `.claude/hooks/pre-commit.sh`:
```bash
#!/bin/bash
# Run linter before committing
npm run lint --silent
if [ $? -ne 0 ]; then
  echo "Lint errors found. Please fix before committing."
  exit 1
fi
```

**Step 1:** Identify a repetitive task you do manually

**Step 2:** Ask Claude to help create a hook:
> "I want to automatically run tests before every commit. Help me create a pre-commit hook for Claude Code."

---

#### Phase 4: Package for Sharing

**Mission:** Make your tool usable by others.

**Step 1:** Document your tool:
- What it does
- How to install
- How to use
- Configuration options

**Step 2:** Create a README:
```markdown
# My Custom Tool

## Installation
Copy the `skills/my-skill` folder to your Claude Code skills directory.

## Usage
Type `/my-skill` in Claude Code.

## Configuration
Set these environment variables...
```

**Step 3:** Consider publishing:
- GitHub repository
- MCP server registry
- Share in the course discussion

---

### ✅ Completion Criteria

**To complete this quest, reply to this issue with:**

1. **Tool Created:** What custom tool did you build? (skill, hook, or MCP)
2. **Code/Config:** Share your SKILL.md or hook script
3. **Demo:** Screenshot or description of it working
4. **Use Case:** What problem does it solve for you?

---

### 💡 Hints

<details>
<summary>🔑 Hint 1: Skill File Location</summary>

Skills live in your project or user config:
- Project: `./skills/skill-name/SKILL.md`
- User: `~/.config/claude-code/skills/skill-name/SKILL.md`

Project skills override user skills with same name.
</details>

<details>
<summary>🔑 Hint 2: Skill Best Practices</summary>

- Keep skills focused (one purpose)
- Include examples in the SKILL.md
- Provide clear instructions Claude can follow
- Test with different scenarios
</details>

<details>
<summary>🔑 Hint 3: Debugging Skills</summary>

If your skill doesn't work:
1. Check file location and naming
2. Verify SKILL.md frontmatter format
3. Try: "Read my skill file at [path]"
4. Ask: "Why isn't /my-skill working?"
</details>

---

### ⭐ Bonus Challenges (+50 XP each)

- [ ] **Multi-Step Skill:** Create a skill that uses multiple Claude tools (+50 XP)
- [ ] **Parameterized:** Create a skill that accepts arguments (+50 XP)
- [ ] **Published:** Share your skill publicly for others to use (+100 XP)

---

### 📚 Resources

- [Skills Documentation](https://docs.anthropic.com/claude-code/skills)
- [Hooks Guide](https://docs.anthropic.com/claude-code/hooks)
- [MCP Server Development](https://modelcontextprotocol.io/docs/server)

---

### 🎖️ Quest Complete?

Post your completion proof above, then proceed to **Quest 4.3: Workflow Automation**!
