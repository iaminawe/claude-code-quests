---
title: "[QUEST 2.2] Context Mastery"
labels: realm:2-navigation, type:quest, difficulty:intermediate, skill:prompting, xp:200
milestone: "Realm 2: Navigation"
---

## 🎯 Quest: Context Mastery

**Realm:** 2 - Navigation
**Difficulty:** ⭐⭐
**XP Reward:** 200
**Estimated Time:** 35-45 minutes

---

### 📖 The Story

> *Your companion has a powerful but finite memory. Like a wise advisor, it performs best when briefed on the kingdom's laws and customs. Learn to craft the sacred scrolls—CLAUDE.md files—that encode your project's wisdom.*

---

### 🎓 Learning Objectives

By completing this quest, you will:
- [ ] Understand how Claude Code uses context files
- [ ] Create effective CLAUDE.md files
- [ ] Learn what information helps Claude most
- [ ] See the difference context makes in responses

---

### 📋 Prerequisites

- [ ] Completed Quest 2.1: Codebase Explorer
- [ ] A project to add context to (can be the mystery codebase or your own)

---

### 🗺️ Quest Steps

#### Phase 1: Experience the Absence

**Mission:** See what happens without project context.

**Step 1:** Start a fresh session in a project WITHOUT a CLAUDE.md file:
```bash
cd /path/to/project-without-context
claude
```

**Step 2:** Ask Claude about project conventions:
> "What testing framework does this project use and what's the convention for test file names?"

> "Where should I add a new API endpoint?"

> "What's the preferred way to handle errors in this codebase?"

**Notice:** Claude has to guess or explore extensively. It might get things wrong.

---

#### Phase 2: Create Your Context File

**Mission:** Create a CLAUDE.md that teaches Claude about your project.

Create a file called `CLAUDE.md` in your project root with these sections:

```markdown
# Project Context

## Overview
[One paragraph describing what this project does]

## Tech Stack
- Language: [e.g., Python 3.11]
- Framework: [e.g., FastAPI]
- Database: [e.g., PostgreSQL with SQLAlchemy]
- Testing: [e.g., pytest]

## Project Structure
```
src/
├── api/          # API route handlers
├── models/       # Database models
├── services/     # Business logic
└── utils/        # Shared utilities
tests/            # Test files mirror src/ structure
```

## Conventions
- [Naming conventions]
- [File organization rules]
- [Code style preferences]

## Commands
- `npm run dev` - Start development server
- `npm test` - Run tests
- `npm run lint` - Check code style

## Important Notes
- [Things Claude should know]
- [Common gotchas]
- [Architectural decisions]
```

**Step 3:** Ask Claude to help you fill it in:
> "Help me create a CLAUDE.md file for this project. Read through the codebase and suggest what should be documented."

---

#### Phase 3: Experience the Difference

**Mission:** See how context changes Claude's responses.

**Step 1:** Exit and restart Claude to ensure it reads the new CLAUDE.md:
```bash
exit
claude
```

**Step 2:** Ask the same questions from Phase 1:
> "What testing framework does this project use and what's the convention for test file names?"

> "Where should I add a new API endpoint?"

**Notice:** Claude should now give accurate, project-specific answers.

---

#### Phase 4: Advanced Context Patterns

**Mission:** Learn advanced context file techniques.

**Technique 1: Directory-specific context**

Create `src/api/CLAUDE.md`:
```markdown
# API Directory Context

This directory contains all API route handlers.

## Conventions
- One router per resource (users.py, products.py)
- Use dependency injection for services
- All endpoints should have OpenAPI descriptions

## Adding a New Endpoint
1. Create or find the appropriate router file
2. Add the route function with type hints
3. Add to router in __init__.py
4. Write tests in tests/api/
```

**Technique 2: File header comments**

For complex files, add context at the top:
```python
"""
Authentication middleware.

CONTEXT FOR CLAUDE:
- This uses JWT tokens stored in httpOnly cookies
- Tokens are verified against Redis for revocation checking
- User object is attached to request.state.user
"""
```

---

### ✅ Completion Criteria

**To complete this quest, reply to this issue with:**

1. **Before & After:** An example question where Claude's answer improved with CLAUDE.md
2. **Your CLAUDE.md:** Share your context file (or key sections)
3. **Sections Used:** Which sections of CLAUDE.md did you find most valuable?
4. **Reflection:** What information would you add for a new team member? (That's often what Claude needs too)

---

### 💡 Hints

<details>
<summary>🔑 Hint 1: What Claude Needs Most</summary>

Priority order for CLAUDE.md content:
1. **Commands** - How to build, test, run
2. **Structure** - Where different types of code live
3. **Conventions** - Naming, organization, style
4. **Gotchas** - Non-obvious things that cause mistakes
5. **Architecture** - Why things are structured this way
</details>

<details>
<summary>🔑 Hint 2: Keep It Concise</summary>

CLAUDE.md is read at the start of every conversation. Keep it:
- Under 500 lines for project root
- Under 100 lines for directory-specific
- Focused on actionable information

Don't repeat what's obvious from the code itself.
</details>

<details>
<summary>🔑 Hint 3: Multiple Context Files</summary>

Claude reads CLAUDE.md files hierarchically:
- Project root CLAUDE.md (always read)
- Directory CLAUDE.md (when working in that directory)

Use directory-specific files for deep context in complex areas.
</details>

---

### ⭐ Bonus Challenges (+50 XP each)

- [ ] **Monorepo Master:** Create CLAUDE.md files for a project with multiple packages (+50 XP)
- [ ] **Living Documentation:** Add a section that helps Claude update the CLAUDE.md itself when conventions change (+50 XP)
- [ ] **Context Audit:** Ask Claude "What do you know about this project?" and see how well your CLAUDE.md is working (+50 XP)

---

### 📚 Resources

- [Project Context Files](https://docs.anthropic.com/claude-code/context)
- [CLAUDE.md Best Practices](https://docs.anthropic.com/claude-code/context/best-practices)

---

### 🎖️ Quest Complete?

Post your completion proof above, then proceed to **Quest 2.3: Multi-file Operations**!
