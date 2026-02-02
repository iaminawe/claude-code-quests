"""
A simple calculator with some bugs to fix.
Used for Quest 1.2: The Conversation
"""

def add(a, b):
    """Add two numbers."""
    return a + b


def subtract(a, b):
    """Subtract b from a."""
    # Bug: operands are reversed
    return b - a


def multiply(a, b):
    """Multiply two numbers."""
    return a * b


def divide(a, b):
    """Divide a by b."""
    # Bug: no zero division handling
    return a / b


def power(base, exponent):
    """Raise base to the power of exponent."""
    # Bug: off-by-one error
    result = 1
    for _ in range(exponent - 1):
        result *= base
    return result


def absolute(n):
    """Return the absolute value of n."""
    # Bug: doesn't handle negative numbers correctly
    if n > 0:
        return n
    return n  # Should negate


def calculate(expression):
    """
    Parse and calculate a simple expression.
    Supports: +, -, *, /, ^
    Example: "5 + 3" returns 8
    """
    parts = expression.split()
    if len(parts) != 3:
        raise ValueError("Expression must be in format: 'a op b'")

    a = float(parts[0])
    op = parts[1]
    b = float(parts[2])

    operations = {
        '+': add,
        '-': subtract,
        '*': multiply,
        '/': divide,
        '^': power,
    }

    if op not in operations:
        raise ValueError(f"Unknown operator: {op}")

    return operations[op](a, b)


if __name__ == "__main__":
    print("Simple Calculator")
    print("Enter expressions like '5 + 3' or 'quit' to exit")
    print()

    while True:
        try:
            expr = input("> ")
            if expr.lower() == 'quit':
                break
            result = calculate(expr)
            print(f"= {result}")
        except Exception as e:
            print(f"Error: {e}")
