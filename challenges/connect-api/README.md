# Connect API

**Used in:** Quest 4.1 - MCP Servers

## About

This is a starter project for learning to connect Claude Code to external APIs via MCP. Your task is to configure an MCP source that connects to a weather API.

## The Challenge

1. Set up an MCP source configuration
2. Connect to a public weather API (like Open-Meteo)
3. Use Claude Code to fetch weather data through the source
4. Query weather for your location

## Files

- `source-template.json` - Template for MCP source configuration
- `example-queries.md` - Example queries to try once connected

## API Suggestion

[Open-Meteo](https://open-meteo.com/) is a free weather API that doesn't require authentication - perfect for learning.

Base URL: `https://api.open-meteo.com/v1/forecast`

Example query:
```
?latitude=52.52&longitude=13.41&current_weather=true
```

## Learning Goals

- Understand MCP source configuration
- Connect external APIs to Claude Code
- Use natural language to query APIs
