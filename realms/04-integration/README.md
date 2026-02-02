# Realm 4: Integration

**"Connect worlds, multiply power"**

## Overview

You command agents and navigate complex codebases. Now extend Claude's capabilities by connecting external services, building custom tools, and automating workflows.

## Badge: Architect

Complete all quests in this realm to earn the **Architect** badge.

## Quests

| Quest | Name | XP | Focus |
|-------|------|----|----|
| 4.1 | MCP Servers | 250 | Model Context Protocol basics |
| 4.2 | Custom Tools | 300 | Building your own tools |
| 4.3 | Workflow Automation | 300 | Skills, hooks, automation |

**Total XP Available:** 850 (+ up to 300 bonus)

## What You'll Learn

### Quest 4.1: MCP Servers
- What is the Model Context Protocol
- Connecting to MCP servers
- Using tools from external sources
- Authentication and configuration

### Quest 4.2: Custom Tools
- Designing effective tools
- API integration patterns
- Tool schemas and descriptions
- Testing custom tools

### Quest 4.3: Workflow Automation
- Creating custom skills (slash commands)
- Using hooks for automation
- Building repeatable workflows
- Combining multiple integrations

## Prerequisites

- Completed Realm 3 (Commander badge)
- Basic understanding of APIs
- Willingness to experiment with configuration

## Challenge Codebases

This realm uses:
- `challenges/connect-api/` - Practice API integration

## Key Concepts

### Model Context Protocol (MCP)

MCP allows Claude to connect to external services:
- Data sources (databases, APIs)
- Tools (GitHub, Linear, Slack)
- Custom servers you build

### Skills

Custom slash commands that extend functionality:
```
/my-skill [args]
```

### Hooks

Automated actions triggered by events:
- Pre-commit validation
- Post-tool-call processing
- Custom workflows

## Tips for Success

1. **Start simple** - one integration at a time
2. **Read the docs** - MCP has specific patterns
3. **Test incrementally** - verify each connection
4. **Security matters** - handle credentials carefully

## Ready?

Filter issues by `realm:4-integration` to find your quests!
