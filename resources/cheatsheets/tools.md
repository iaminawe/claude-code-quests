# Claude Code Tools Cheatsheet

Quick reference for all the tools Claude Code can use.

## File Reading Tools

### Read
**Purpose:** View file contents

```
"Show me what's in package.json"
"Read the README file"
"What's in src/index.ts?"
```

**Best for:** Examining specific files you know exist

---

### Glob
**Purpose:** Find files by pattern

```
"Find all TypeScript files"
"List all test files in this project"
"What markdown files are in docs/?"
```

**Patterns:**
- `*.ts` - All TypeScript files in current dir
- `**/*.ts` - All TypeScript files recursively
- `src/**/*.test.js` - All test files in src/

**Best for:** Discovering files, understanding project structure

---

### Grep
**Purpose:** Search file contents

```
"Find all uses of useState in this project"
"Where is the login function defined?"
"Search for TODO comments"
```

**Best for:** Finding where code is used, locating definitions

---

## File Writing Tools

### Write
**Purpose:** Create new files

```
"Create a new file called utils.ts with a helper function"
"Make a README.md for this project"
```

**Best for:** Creating new files from scratch

---

### Edit
**Purpose:** Modify existing files

```
"Change the function name from foo to bar"
"Add error handling to this function"
"Fix the typo on line 15"
```

**Best for:** Targeted changes to existing code

---

## Execution Tools

### Bash
**Purpose:** Run shell commands

```
"Run the tests"
"Install the dependencies"
"Check the git status"
"Build the project"
```

**Best for:** Running commands, git operations, build tools

---

### Task
**Purpose:** Spawn sub-agents for complex operations

```
"Explore this codebase and summarize the architecture"
"Research how authentication works in this project"
"Plan the implementation for this feature"
```

**Agent Types:**
- `Explore` - Research and navigation
- `Plan` - Design and architecture
- `Bash` - Command execution
- `general-purpose` - Complex multi-step tasks

**Best for:** Deep research, parallel operations, complex tasks

---

## Quick Decision Guide

| I want to... | Use |
|--------------|-----|
| See a file's contents | Read |
| Find files by name | Glob |
| Find code by content | Grep |
| Create a new file | Write |
| Change existing code | Edit |
| Run a command | Bash |
| Deep research | Task (Explore) |
| Plan implementation | Task (Plan) |

---

## Tips

1. **Be specific** - "Read src/utils/auth.ts" is better than "read the auth file"
2. **Describe your goal** - Let Claude choose the right tool
3. **Chain operations** - "Find all uses of X and show me each file"
4. **Verify changes** - Ask Claude to read back modified files
