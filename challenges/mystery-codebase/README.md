# Mystery Codebase

**Used in:** Quest 2.1 - Codebase Explorer

## About

This is an unfamiliar codebase for a task management API. Your job is to explore it using Claude Code's navigation tools and answer questions about its structure.

## The Challenge

Without reading this README's hints, use Claude Code to discover:

1. What framework is this built with?
2. Where are the API routes defined?
3. How is authentication handled?
4. What database is used?
5. Where would you add a new endpoint?

## How to Explore

Use Claude Code's tools:
- `Glob` to find files
- `Grep` to search content
- `Read` to examine files
- `Task` with Explore agent for deeper investigation

## Structure Hints

<details>
<summary>Spoiler: Architecture Overview</summary>

This is a Flask application with:
- RESTful API endpoints
- SQLite database
- JWT authentication
- Modular route organization

Key directories:
- `src/` - Main application code
- `src/routes/` - API endpoint definitions
- `src/models/` - Database models
- `src/auth/` - Authentication logic

</details>

## Learning Goals

- Practice exploration strategies
- Learn to navigate without prior knowledge
- Build mental models of unfamiliar code
