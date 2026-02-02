---
title: "[QUEST 2.3] Multi-file Operations"
labels: realm:2-navigation, type:quest, difficulty:intermediate, skill:tools, xp:250
milestone: "Realm 2: Navigation"
---

## 🎯 Quest: Multi-file Operations

**Realm:** 2 - Navigation
**Difficulty:** ⭐⭐
**XP Reward:** 250
**Estimated Time:** 40-50 minutes

---

### 📖 The Story

> *A true navigator doesn't just explore—they reshape the terrain. When a river must change course, it affects everything downstream. Learn to make coordinated changes across your codebase, keeping everything in harmony.*

---

### 🎓 Learning Objectives

By completing this quest, you will:
- [ ] Perform coordinated changes across multiple files
- [ ] Safely rename functions, variables, and files
- [ ] Understand impact analysis before changes
- [ ] Handle refactoring with confidence

---

### 📋 Prerequisites

- [ ] Completed Quest 2.2: Context Mastery
- [ ] The refactor-me challenge codebase

---

### 🛠️ Setup

```bash
cd /path/to/claude-code-quests/challenges/refactor-me
claude
```

This codebase has intentional issues that require multi-file changes to fix.

---

### 🗺️ Quest Steps

#### Phase 1: Impact Analysis

**Mission:** Understand before you change.

**Step 1:** The refactor-me codebase has a function called `getData()` that needs to be renamed to `fetchUserData()`. Before making any changes:

> "I want to rename the function `getData` to `fetchUserData`. Before we do this, analyze the impact. Where is this function defined? Where is it called? What files will need to change?"

**Document:**
- Definition location: ___________
- Number of call sites: ___________
- Files affected: ___________

**Step 2:** Ask about risks:
> "What could go wrong with this rename? Are there any edge cases to watch for?"

---

#### Phase 2: The Coordinated Rename

**Mission:** Execute a multi-file rename safely.

**Step 1:** Perform the rename:
> "Now rename `getData` to `fetchUserData` across the entire codebase. Update the function definition and all call sites."

**Step 2:** Verify the changes:
> "Show me all the changes you made"

**Step 3:** Check for issues:
> "Did we miss anything? Search for any remaining references to getData"

---

#### Phase 3: Type/Interface Changes

**Mission:** Handle changes that cascade through type definitions.

**Scenario:** The `User` type needs a new field `lastLoginDate`.

**Step 1:** Analyze impact:
> "I want to add a `lastLoginDate` field to the User type. What files work with User objects that might need updates?"

**Step 2:** Make the change:
> "Add `lastLoginDate: Date | null` to the User type and update all places that create User objects to include this field (set to null for now)"

**Step 3:** Verify:
> "Are there any type errors after this change?"

---

#### Phase 4: File Reorganization

**Mission:** Move files while maintaining working imports.

**Scenario:** The `utils/helpers.js` file has grown too large. Split it up.

**Step 1:** Analyze:
> "Look at utils/helpers.js. What logical groupings of functions exist that could be split into separate files?"

**Step 2:** Plan:
> "Create a plan to split helpers.js into multiple focused files. Show me what the new structure would look like and what imports would need to change."

**Step 3:** Execute (if time permits):
> "Execute the split. Create the new files and update all imports throughout the project."

---

### ✅ Completion Criteria

**To complete this quest, reply to this issue with:**

1. **Impact Analysis:** For the getData rename, list files affected and number of changes
2. **Verification Method:** How did you verify the rename was complete?
3. **Cascade Example:** Describe what happened when you added the User field
4. **Reflection:** What's your strategy for multi-file changes now?

---

### 💡 Hints

<details>
<summary>🔑 Hint 1: Always Analyze First</summary>

Before any multi-file change, ask Claude to:
1. Find all occurrences
2. Explain the impact
3. Identify risks

Then review before saying "proceed."
</details>

<details>
<summary>🔑 Hint 2: Incremental Verification</summary>

For large changes:
1. Make changes to one file
2. Verify it works
3. Proceed to next file
4. Check for issues
5. Repeat

Don't do everything at once without checking.
</details>

<details>
<summary>🔑 Hint 3: Use Git</summary>

Before big refactors:
```
git add . && git commit -m "Before refactor: getData rename"
```

If something goes wrong:
```
git checkout .
```

Ask Claude to help with git!
</details>

---

### ⭐ Bonus Challenges (+50 XP each)

- [ ] **Safe Refactor:** Use git branches to make changes safely with ability to rollback (+50 XP)
- [ ] **Test Coverage:** Before refactoring, ask Claude if tests cover the code being changed (+50 XP)
- [ ] **Extract Component:** Extract a reusable function from duplicated code in multiple files (+50 XP)

---

### 📚 Resources

- [Multi-file Editing](https://docs.anthropic.com/claude-code/editing)
- [Safe Refactoring Patterns](https://docs.anthropic.com/claude-code/refactoring)

---

### 🎖️ Realm 2 Complete!

If you've finished all three quests (2.1, 2.2, 2.3), you've earned the **Explorer Badge**! 🛡️

**Total XP from Realm 2:** 650 XP (+ up to 450 bonus XP)

**Cumulative:** 1,100 XP

**Proceed to Realm 3: Orchestration** to master agent management!
