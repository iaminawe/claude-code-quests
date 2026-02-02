# Realm 3: Orchestration

**"A true commander knows when to delegate"**

## Overview

You can navigate codebases and communicate clearly. Now learn to orchestrate multiple agents, run tasks in parallel, and manage complex, long-running operations.

## Badge: Commander

Complete all quests in this realm to earn the **Commander** badge.

## Quests

| Quest | Name | XP | Focus |
|-------|------|----|----|
| 3.1 | Agent Spawning | 200 | Task tool, subagent types |
| 3.2 | Parallel Worlds | 250 | Concurrent execution |
| 3.3 | Memory & Context | 250 | Long conversations, summarization |

**Total XP Available:** 700 (+ up to 300 bonus)

## What You'll Learn

### Quest 3.1: Agent Spawning
- The Task tool and when to use it
- Different subagent types (Explore, Plan, Bash, etc.)
- Delegating research vs. execution
- Reading agent results

### Quest 3.2: Parallel Worlds
- Running multiple agents concurrently
- Understanding dependencies
- Maximizing efficiency through parallelism
- When NOT to parallelize

### Quest 3.3: Memory & Context
- How Claude's context window works
- Strategies for long conversations
- Automatic summarization
- Maintaining continuity across sessions

## Prerequisites

- Completed Realm 2 (Explorer badge)
- Comfort with multi-file operations

## Key Concepts

### Subagent Types

| Type | Use Case |
|------|----------|
| `Explore` | Research, find files, answer questions |
| `Plan` | Design implementation strategies |
| `Bash` | Execute commands |
| `general-purpose` | Complex multi-step tasks |

### Parallelism Rules

- Independent tasks → run in parallel
- Dependent tasks → run sequentially
- Uncertain dependencies → ask Claude

## Tips for Success

1. **Think before spawning** - is an agent needed?
2. **Be specific in prompts** - agents work autonomously
3. **Monitor background tasks** - check on long-running work
4. **Learn the patterns** - recognize parallelizable work

## Ready?

Filter issues by `realm:3-orchestration` to find your quests!
