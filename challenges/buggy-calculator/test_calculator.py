"""Tests for the buggy calculator."""

import pytest
from calculator import add, subtract, multiply, divide, power, absolute, calculate


class TestAdd:
    def test_positive_numbers(self):
        assert add(2, 3) == 5

    def test_negative_numbers(self):
        assert add(-2, -3) == -5

    def test_mixed_numbers(self):
        assert add(-2, 5) == 3


class TestSubtract:
    def test_positive_numbers(self):
        assert subtract(5, 3) == 2  # Will fail - bug!

    def test_negative_result(self):
        assert subtract(3, 5) == -2  # Will fail - bug!

    def test_same_numbers(self):
        assert subtract(5, 5) == 0


class TestMultiply:
    def test_positive_numbers(self):
        assert multiply(3, 4) == 12

    def test_by_zero(self):
        assert multiply(5, 0) == 0

    def test_negative_numbers(self):
        assert multiply(-3, -4) == 12


class TestDivide:
    def test_even_division(self):
        assert divide(10, 2) == 5

    def test_decimal_result(self):
        assert divide(5, 2) == 2.5

    def test_divide_by_zero(self):
        # Will fail - no error handling!
        with pytest.raises(ZeroDivisionError):
            divide(5, 0)


class TestPower:
    def test_square(self):
        assert power(2, 2) == 4  # Will fail - off by one!

    def test_cube(self):
        assert power(2, 3) == 8  # Will fail - off by one!

    def test_power_of_one(self):
        assert power(5, 1) == 5  # Will fail - off by one!

    def test_power_of_zero(self):
        assert power(5, 0) == 1  # Will fail - off by one!


class TestAbsolute:
    def test_positive(self):
        assert absolute(5) == 5

    def test_negative(self):
        assert absolute(-5) == 5  # Will fail - bug!

    def test_zero(self):
        assert absolute(0) == 0


class TestCalculate:
    def test_addition(self):
        assert calculate("5 + 3") == 8

    def test_subtraction(self):
        assert calculate("10 - 4") == 6  # Will fail due to subtract bug

    def test_invalid_format(self):
        with pytest.raises(ValueError):
            calculate("5+3")  # No spaces

    def test_unknown_operator(self):
        with pytest.raises(ValueError):
            calculate("5 % 3")
