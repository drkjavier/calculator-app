# Calculator App Tests

This directory contains comprehensive unit tests for the Calculator application using Vitest and React Testing Library.

## Test Files

### Calculator.spec.tsx
Main calculator component tests covering:
- **Initial Render**: Verifies initial state and all buttons are rendered
- **Number Input**: Tests digit entry, multi-digit numbers, and 10-digit limit enforcement
- **Decimal Input**: Validates decimal point handling and prevention of multiple decimals
- **Number Formatting**: Tests Intl.NumberFormat integration with space thousand separators and dot decimal separator
- **Basic Operations**: Addition, subtraction, multiplication, division, and division by zero
- **Chained Operations**: Multiple sequential calculations
- **Clear Function**: AC button functionality
- **Backspace Function**: Digit removal and reset behavior
- **Percent Function**: Percentage calculations
- **Toggle Sign Function**: Positive/negative number toggling
- **Complex Calculations**: Real-world calculation scenarios
- **Edge Cases**: Unusual input sequences and error handling

### App.spec.tsx
App component integration tests:
- Component rendering without crashes
- Calculator component integration
- DOM structure verification

### utils.spec.ts
Utility function tests covering:
- **countDigits**: Digit counting excluding decimals and non-numeric characters
- **formatDisplay**: Intl.NumberFormat integration testing for:
  - Single digits, hundreds, thousands, millions
  - Decimal separator formatting (always dot)
  - Thousand separator formatting (always space)
  - Negative numbers
  - Very large numbers
  - Decimal precision
- **performCalculation**: All arithmetic operations:
  - Addition (positive, negative, decimals)
  - Subtraction (all cases)
  - Multiplication (all cases)
  - Division (including by zero)

## Running Tests

```bash
# Run tests once
npm test -- --run

# Run tests in watch mode
npm test

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

## Test Setup

The test environment is configured in:
- `vite.config.ts` - Vitest configuration
- `src/test-setup.ts` - Global test setup with auto-cleanup

## Key Testing Patterns

### Helper Functions
```typescript
// Get display value (handles non-breaking spaces from Intl.NumberFormat)
const getDisplayValue = () => {
  const display = document.querySelector('.display');
  return display?.textContent || '';
};

// Normalize spaces for comparison
const normalizeSpaces = (str: string) => str.replace(/\s/g, ' ');

// Click calculator button
const clickButton = (label: string) => {
  const button = screen.getByRole('button', { name: label });
  fireEvent.click(button);
};
```

### Testing Number Formatting
Since Intl.NumberFormat uses non-breaking space (U+202F) instead of regular space, tests normalize spaces for comparison:

```typescript
expect(normalizeSpaces(getDisplayValue())).toBe('1 234 567');
```

### Testing Special Values
- **Infinity**: Displayed as `∞` symbol by Intl.NumberFormat
- **Trailing decimals**: Removed by formatDisplay (e.g., `5.` becomes `5`)

## Test Coverage

The test suite includes **83 tests** covering:
- ✅ All calculator operations
- ✅ Number formatting with Intl.NumberFormat
- ✅ Input validation and limits
- ✅ Error handling
- ✅ Edge cases
- ✅ Complex calculation scenarios

## Notes

- Tests use `fireEvent` instead of `userEvent` for reliability and speed
- Each test suite uses `beforeEach` to render a fresh component
- Tests properly handle non-breaking spaces from Intl.NumberFormat
- All tests are independent and can run in any order
