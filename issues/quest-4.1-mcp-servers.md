---
title: "[QUEST 4.1] MCP Servers"
labels: realm:4-integration, type:quest, difficulty:advanced, skill:integration, xp:250
milestone: "Realm 4: Integration"
---

## 🎯 Quest: MCP Servers

**Realm:** 4 - Integration
**Difficulty:** ⭐⭐⭐
**XP Reward:** 250
**Estimated Time:** 45-60 minutes

---

### 📖 The Story

> *Your companion is powerful alone, but true mastery comes from connection. The Model Context Protocol (MCP) allows Claude to speak with other services—databases, APIs, tools. Learn to build these bridges and expand what's possible.*

---

### 🎓 Learning Objectives

By completing this quest, you will:
- [ ] Understand what MCP (Model Context Protocol) is
- [ ] Configure an MCP server connection
- [ ] Use MCP tools through Claude Code
- [ ] Troubleshoot common MCP issues

---

### 📋 Prerequisites

- [ ] Completed Realm 3 (Commander badge)
- [ ] Basic understanding of servers and APIs

---

### 🗺️ Quest Steps

#### Phase 1: Understanding MCP

**What is MCP?**

MCP (Model Context Protocol) is a standard for connecting AI assistants to external tools and data sources. It allows Claude to:
- Access databases
- Call external APIs
- Use specialized tools
- Connect to services like GitHub, Slack, etc.

**Step 1:** Ask Claude about MCP:
> "Explain MCP (Model Context Protocol) to me. What can it do and why would I use it?"

---

#### Phase 2: Your First MCP Server

**Mission:** Connect to a simple MCP server.

We'll use the **weather MCP example** from the challenges folder.

**Step 1:** Examine the source template:
```bash
cd challenges/connect-api
cat source-template.json
```

**Step 2:** Create an MCP source configuration.

For Claude Code, create a sources directory and add the weather source:
```bash
mkdir -p ~/.config/claude-code/sources
```

**Step 3:** Ask Claude to help configure:
> "Help me set up an MCP connection to Open-Meteo weather API. What configuration do I need?"

---

#### Phase 3: Using MCP Tools

**Mission:** Use the connected MCP server.

**Step 1:** Once connected, ask Claude to list available tools:
> "What MCP tools do you have access to now?"

**Step 2:** Use an MCP tool:
> "Using the weather API, what's the current temperature in Vancouver, Canada?"

**Step 3:** Try a more complex query:
> "Compare the weather forecast for the next 3 days between Vancouver and Tokyo"

---

#### Phase 4: MCP Server Types

**Mission:** Understand different MCP server patterns.

**Type 1: Remote MCP Servers**
- Hosted services (cloud APIs)
- Connected via URL
- Example: Weather APIs, GitHub, Slack

**Type 2: Local MCP Servers (stdio)**
- Run on your machine
- Started as subprocess
- Example: Database tools, local file processors

**Step 1:** Ask Claude about the difference:
> "What's the difference between remote MCP servers and local stdio MCP servers? When would I use each?"

**Step 2:** If you have a local MCP server available:
> "Help me configure a local MCP server that runs as a subprocess"

---

### ✅ Completion Criteria

**To complete this quest, reply to this issue with:**

1. **MCP Understanding:** In your own words, what is MCP and why is it useful?
2. **Connection Evidence:** Screenshot or log showing you connected to an MCP server
3. **Tool Usage:** Example of using an MCP tool to get real data
4. **Reflection:** What external services would you most want to connect via MCP?

---

### 💡 Hints

<details>
<summary>🔑 Hint 1: MCP Configuration Location</summary>

MCP sources are configured differently depending on your setup:
- Claude Code CLI: `~/.config/claude-code/sources/`
- Craft Agent: Workspace sources directory
- Claude Desktop: `claude_desktop_config.json`

Ask Claude where to put config for your specific setup.
</details>

<details>
<summary>🔑 Hint 2: Testing MCP Connections</summary>

To test if an MCP connection works:
1. Ask Claude "What MCP tools are available?"
2. If it lists tools from your server, connection works
3. If not, check config file path and format
</details>

<details>
<summary>🔑 Hint 3: Common MCP Issues</summary>

- **Can't connect:** Check server URL and authentication
- **Tools not showing:** Server may need to be restarted
- **Permission errors:** Some MCP tools need explicit approval
</details>

---

### ⭐ Bonus Challenges (+50 XP each)

- [ ] **Multi-Source:** Connect 2+ different MCP servers and use them together (+50 XP)
- [ ] **Local Server:** Set up and connect to a local stdio MCP server (+50 XP)
- [ ] **Error Handling:** Intentionally misconfigure something and learn from the error messages (+50 XP)

---

### 📚 Resources

- [MCP Protocol Specification](https://modelcontextprotocol.io)
- [Claude Code MCP Guide](https://docs.anthropic.com/claude-code/mcp)
- [Example MCP Servers](https://github.com/modelcontextprotocol/servers)

---

### 🎖️ Quest Complete?

Post your completion proof above, then proceed to **Quest 4.2: Custom Tools**!
