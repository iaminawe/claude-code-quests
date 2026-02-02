# Effective Prompting Guide

How to communicate clearly with Claude Code for better results.

## The CLEAR Framework

### C - Context
Tell Claude what you're working on.

**Weak:** "Fix the bug"
**Strong:** "In our React e-commerce app, there's a bug in the shopping cart"

### L - Language/Stack
Specify technologies when relevant.

**Weak:** "Create a function"
**Strong:** "Create a TypeScript function"

### E - Expectations
Describe what you want to achieve.

**Weak:** "Make it better"
**Strong:** "Add input validation and error handling"

### A - Assumptions
State what Claude can assume (or not).

**Weak:** "Update the config"
**Strong:** "Update the config, assuming we're using the default settings"

### R - Restrictions
Mention what NOT to do if important.

**Weak:** "Refactor this"
**Strong:** "Refactor this, but don't change the public API"

---

## Prompt Patterns

### Exploratory (when you're unsure)

```
"I'm trying to understand how authentication works in this codebase.
Can you explore and explain the auth flow?"
```

### Directive (when you know what you want)

```
"Add a validateEmail function to src/utils/validation.ts that:
- Takes a string parameter
- Returns true if valid email format
- Returns false otherwise"
```

### Iterative (refining results)

```
Round 1: "Create a button component"
Round 2: "Add hover and focus states"
Round 3: "Make it accessible with proper ARIA labels"
```

### Debugging

```
"This function is returning undefined. Here's the expected behavior:
[describe expected]
And here's what's happening:
[describe actual]
Can you identify the issue?"
```

---

## Do's and Don'ts

### Do

- **Be specific about files:** "Edit src/components/Button.tsx"
- **Explain the why:** "We need this for accessibility compliance"
- **Show examples:** "Similar to how the Header component works"
- **Ask for verification:** "After making changes, show me the updated code"

### Don't

- **Be vague:** "Make it work better"
- **Assume context:** "Fix that thing we talked about"
- **Skip details:** "Add some validation"
- **Forget verification:** Always confirm changes are correct

---

## When to Start Fresh

Sometimes it's better to start a new conversation:

- Context has become confusing
- You're switching to an unrelated task
- Claude seems to have "forgotten" earlier context
- You want a fresh perspective

---

## Debugging Claude's Responses

### If Claude misunderstands:

1. Rephrase more specifically
2. Provide an example of what you want
3. Point out what was wrong: "That's not quite right because..."

### If Claude can't find something:

1. Verify the path/name is correct
2. Ask Claude to search more broadly
3. Provide the exact location if you know it

### If Claude makes wrong changes:

1. Undo and be more specific
2. Add constraints: "Don't modify X"
3. Ask Claude to explain its reasoning first

---

## Template for Complex Requests

```
## Goal
[What you want to achieve]

## Context
[Relevant background]

## Specifics
- [Detail 1]
- [Detail 2]
- [Detail 3]

## Constraints
- [What NOT to do]
- [Limitations to respect]

## Success Criteria
[How to know it's done correctly]
```
