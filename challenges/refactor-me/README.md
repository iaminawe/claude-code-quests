# Refactor Me

**Used in:** Quest 2.3 - Multi-file Operations

## About

This codebase contains a utility library with a function named `getData` that's used throughout multiple files. Your task is to rename it to `fetchUserData` across the entire codebase using Claude Code.

## The Challenge

The function `getData` is:
- Defined in `utils/api.js`
- Imported and used in multiple files
- Referenced in comments and documentation

Rename it to `fetchUserData` everywhere it appears, maintaining consistency.

## Files Involved

- `utils/api.js` - Definition
- `services/user-service.js` - Usage
- `services/dashboard-service.js` - Usage
- `components/UserProfile.js` - Usage
- `components/Dashboard.js` - Usage
- `tests/api.test.js` - Test references

## Learning Goals

- Coordinate changes across multiple files
- Verify refactoring is complete
- Handle different contexts (imports, calls, comments)
