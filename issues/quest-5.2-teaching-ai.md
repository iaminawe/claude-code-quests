---
title: "[QUEST 5.2] Teaching AI"
labels: realm:5-mastery, type:quest, difficulty:advanced, skill:prompting, xp:250
milestone: "Realm 5: Mastery"
---

## 🎯 Quest: Teaching AI

**Realm:** 5 - Mastery
**Difficulty:** ⭐⭐⭐
**XP Reward:** 250
**Estimated Time:** 2-3 hours

---

### 📖 The Story

> *A master doesn't just use tools—they understand them deeply. You've commanded Claude through many tasks. Now turn inward: learn to optimize Claude's performance, debug its behavior, and teach it to work even better for your specific needs.*

---

### 🎓 Learning Objectives

By completing this quest, you will:
- [ ] Understand advanced prompt engineering techniques
- [ ] Optimize context files for better Claude performance
- [ ] Debug and improve AI behavior systematically
- [ ] Measure improvements quantitatively

---

### 📋 Prerequisites

- [ ] Completed Quest 5.1: Build Your Own
- [ ] A project with CLAUDE.md and regular Claude usage
- [ ] Willingness to experiment and measure

---

### 🗺️ Quest Steps

#### Phase 1: Establish a Baseline

**Mission:** Measure current Claude performance.

**Step 1:** Choose 5-10 representative tasks you regularly ask Claude:
- A code generation task
- A refactoring task
- A debugging task
- An exploration task
- A documentation task

**Step 2:** Run each task and record:
| Task | Attempts Needed | Time to Complete | Quality (1-5) | Notes |
|------|-----------------|------------------|---------------|-------|
| | | | | |

**Step 3:** Calculate your baseline:
- Average attempts to completion: ____
- Average quality score: ____
- Common failure patterns: ____

---

#### Phase 2: Analyze Failure Modes

**Mission:** Understand why Claude sometimes fails.

**Step 1:** Review tasks where Claude struggled:
> "Let's analyze a recent task where you didn't get it right on the first try. What went wrong? Was it unclear instructions, missing context, or something else?"

**Step 2:** Categorize failures:
- **Context failures** - Claude didn't know something it should have
- **Instruction failures** - Claude misunderstood what was asked
- **Capability limits** - Task was genuinely too hard
- **Tool selection** - Claude used wrong tool for the job

**Step 3:** Prioritize fixes:
What category causes the most problems? That's where to focus.

---

#### Phase 3: Optimize Your Context

**Mission:** Improve your CLAUDE.md and context files.

**Step 1:** Audit your current CLAUDE.md:
> "Read my CLAUDE.md file and tell me: What's helpful? What's missing? What's confusing or could mislead you?"

**Step 2:** Add targeted improvements:
For context failures, add:
```markdown
## Things to Know
- [Fact Claude kept missing]
- [Convention Claude kept forgetting]
```

For instruction failures, add:
```markdown
## How to Handle [Task Type]
When asked to [task], always:
1. [Step]
2. [Step]
```

**Step 3:** Test improvements:
Re-run your baseline tasks. Did scores improve?

---

#### Phase 4: Advanced Prompt Patterns

**Mission:** Learn sophisticated prompting techniques.

**Pattern 1: Chain of Thought**
```
Before implementing, outline your approach:
1. What's the goal?
2. What files need to change?
3. What could go wrong?
Then proceed with implementation.
```

**Pattern 2: Role Assignment**
```
Act as a senior developer reviewing junior code.
Be critical but constructive.
Focus on: security, performance, readability.
```

**Pattern 3: Structured Output**
```
Respond with:
## Summary
[One line]
## Changes Made
[Bullet list]
## Verification
[How to test]
```

**Pattern 4: Constraint Setting**
```
Constraints:
- Don't modify files outside /src
- Don't add new dependencies
- Keep functions under 20 lines
```

**Step 1:** Try each pattern on a task
**Step 2:** Note which patterns help most for your work

---

#### Phase 5: Measure Improvement

**Mission:** Quantify your optimization efforts.

**Step 1:** Re-run your baseline tasks with:
- Improved CLAUDE.md
- Better prompting patterns
- Lessons learned

**Step 2:** Record new metrics:
| Task | Before | After | Improvement |
|------|--------|-------|-------------|
| Attempts | | | |
| Quality | | | |

**Step 3:** Calculate improvement:
- Attempt reduction: ____%
- Quality improvement: ____%

---

### ✅ Completion Criteria

**To complete this quest, reply to this issue with:**

1. **Baseline Metrics:** Your initial measurements (average attempts, quality)
2. **Failure Analysis:** Top 3 failure modes you identified
3. **Optimization Applied:** What changes you made (CLAUDE.md updates, prompting patterns)
4. **Improvement Metrics:** Your before/after comparison
5. **Best Pattern:** Which prompting pattern helped most for your work?

---

### 💡 Hints

<details>
<summary>🔑 Hint 1: Be Specific in Measurements</summary>

"It feels faster" isn't a measurement.
"Task X went from 3 attempts to 1 attempt" is.

Track specific, repeatable tasks for valid comparison.
</details>

<details>
<summary>🔑 Hint 2: Iterate Quickly</summary>

Don't try to perfect CLAUDE.md in one pass:
1. Make one change
2. Test it
3. Keep if it helps, revert if not
4. Repeat

Small iterations reveal what actually works.
</details>

<details>
<summary>🔑 Hint 3: Ask Claude to Self-Critique</summary>

After a task:
> "How could I have asked that question better to get a better result faster?"

Claude can often identify where instructions were unclear.
</details>

---

### ⭐ Bonus Challenges (+50 XP each)

- [ ] **50% Improvement:** Achieve 50%+ reduction in attempts needed (+50 XP)
- [ ] **Pattern Library:** Document 5+ prompting patterns that work for you (+50 XP)
- [ ] **Team Optimization:** Improve a shared CLAUDE.md used by your team (+100 XP)

---

### 📚 Resources

- [Prompt Engineering Guide](https://docs.anthropic.com/claude/docs/prompt-engineering)
- [CLAUDE.md Best Practices](https://docs.anthropic.com/claude-code/context)

---

### 🎖️ Quest Complete?

Post your completion proof above, then proceed to **Quest 5.3: Capstone Project**!
