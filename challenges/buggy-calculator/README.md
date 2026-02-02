# Buggy Calculator

**Used in:** Quest 1.2 - The Conversation

## About

This is a simple calculator with several intentional bugs. Your task is to work with Claude Code to identify and fix them through iterative conversation.

## How to Use

```bash
cd challenges/buggy-calculator
python calculator.py
```

Or run the tests:

```bash
python -m pytest test_calculator.py -v
```

## The Challenge

1. Run the tests to see what's failing
2. Use Claude Code to help identify the bugs
3. Practice iterative refinement - don't just ask "fix it"
4. Learn to describe problems clearly

## Bugs Present

<details>
<summary>Spoiler: Bug List (try to find them first!)</summary>

1. Division doesn't handle zero correctly
2. Subtraction order is reversed
3. Power function has an off-by-one error
4. Negative number handling is broken

</details>

## Learning Goals

- Practice clear bug descriptions
- Iterate on fixes with Claude
- Verify fixes work before moving on
