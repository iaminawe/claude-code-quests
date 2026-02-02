# Contributing to Claude Code Quests

Thank you for your interest in contributing! This curriculum is community-driven, and we welcome new quests, improvements, and fixes.

## Ways to Contribute

### 1. Report Issues

Found a problem with a quest? Instructions unclear? Something broken?

- Open an issue using the **Bug Report** template
- Include the quest number and specific problem
- Suggest a fix if you have one

### 2. Improve Existing Quests

Have a better explanation? Found a clearer way to teach a concept?

- Fork the repo
- Make your improvements
- Open a PR with a clear description of changes

### 3. Create New Quests

Want to add a new learning challenge?

#### Quest Requirements

- **Fits a realm**: Must align with an existing realm's theme
- **Clear objectives**: What will learners accomplish?
- **Testable completion**: How do learners prove they're done?
- **Appropriate difficulty**: Match the realm's progression
- **Self-contained**: Learners shouldn't need external resources

#### Quest Template

Use the issue template in `.github/ISSUE_TEMPLATE/quest.md` as your guide.

#### XP Guidelines

| Difficulty | XP Range | Estimated Time |
|------------|----------|----------------|
| Beginner | 100-150 | 15-20 min |
| Intermediate | 150-250 | 25-35 min |
| Advanced | 250-500 | 40-60 min |

### 4. Add Challenge Codebases

The `challenges/` directory contains practice projects. To add one:

1. Create a focused, small project (< 20 files)
2. Include a README explaining its purpose
3. If it has intentional bugs, document them in a `BUGS.md` (spoiler-tagged)
4. Reference it from a quest issue

## Pull Request Process

1. **Fork** the repository
2. **Create a branch**: `git checkout -b feature/quest-name`
3. **Make changes** following our style guide
4. **Test** your quest instructions yourself
5. **Submit PR** with clear description

### PR Checklist

- [ ] Quest follows the standard template
- [ ] XP value is appropriate for difficulty
- [ ] Completion criteria are verifiable
- [ ] Hints are provided for common stuck points
- [ ] Any code examples are tested and working

## Style Guide

### Writing Tone

- **Encouraging** but not condescending
- **Clear** over clever
- **Action-oriented** - tell learners what to DO

### Formatting

- Use proper Markdown headers
- Code blocks with language tags
- Hints in `<details>` tags
- Tables for structured information

### Quest Narrative

Each quest should have a brief narrative hook. Keep it:
- 1-3 sentences
- Thematic to the realm
- Motivating without being cheesy

## Code of Conduct

See [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). We're here to help people learn.

## Questions?

Open a Discussion or reach out to maintainers.

---

Thank you for helping others learn Claude Code!
