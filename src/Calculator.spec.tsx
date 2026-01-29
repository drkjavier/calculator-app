import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor, cleanup } from '@testing-library/react';
import Calculator from './Calculator';

// Helper to get display value (handles non-breaking space from Intl.NumberFormat)
const getDisplayValue = () => {
  const display = document.querySelector('.display');
  return display?.textContent || '';
};

// Helper to normalize spaces (handles both regular space and non-breaking space U+202F)
const normalizeSpaces = (str: string) => str.replace(/\s/g, ' ');

// Helper to click button by label
const clickButton = (label: string) => {
  const button = screen.getByRole('button', { name: label });
  fireEvent.click(button);
};

describe('Calculator', () => {
  beforeEach(() => {
    render(<Calculator />);
  });

  afterEach(() => {
    cleanup();
  });

  describe('Initial Render', () => {
    it('should render with initial display value of 0', () => {
      expect(getDisplayValue()).toBe('0');
    });

    it('should render all calculator buttons', () => {
      // Numbers
      for (let i = 0; i <= 9; i++) {
        expect(screen.getByRole('button', { name: String(i) })).toBeInTheDocument();
      }
      
      // Operations
      expect(screen.getByRole('button', { name: '+' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: '−' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: '×' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: '÷' })).toBeInTheDocument();
      
      // Functions
      expect(screen.getByRole('button', { name: 'AC' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: '⌫' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: '%' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: '±' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: '.' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: '=' })).toBeInTheDocument();
    });
  });

  describe('Number Input', () => {
    it('should display single digit when clicked', () => {
      clickButton('5');
      expect(getDisplayValue()).toBe('5');
    });

    it('should display multiple digits in sequence', () => {
      clickButton('1');
      clickButton('2');
      clickButton('3');
      expect(getDisplayValue()).toBe('123');
    });

    it('should replace 0 with first digit', () => {
      clickButton('7');
      expect(getDisplayValue()).toBe('7');
    });

    it('should enforce max digit limit of 10', () => {
      // Try to enter 11 digits
      for (let i = 0; i < 11; i++) {
        clickButton('1');
      }
      
      expect(screen.getByText('Max 10 digits allowed')).toBeInTheDocument();
      expect(normalizeSpaces(getDisplayValue())).toBe('1 111 111 111');
    });
  });

  describe('Decimal Input', () => {
    it('should add decimal point to number', () => {
      clickButton('5');
      clickButton('.');
      // formatDisplay will remove the trailing dot, but the raw display shows it
      const display = document.querySelector('.display');
      const rawDisplay = (display?.closest('.calculator') as HTMLElement)?.querySelector('.display')?.textContent;
      // Since we're formatting, check that we can add more decimals
      clickButton('2');
      expect(getDisplayValue()).toBe('5.2');
    });

    it('should handle decimal at start', () => {
      clickButton('.');
      // After clicking decimal at start, add a number to verify it works
      clickButton('5');
      expect(getDisplayValue()).toBe('0.5');
    });

    it('should not allow multiple decimal points', () => {
      clickButton('5');
      clickButton('.');
      clickButton('3');
      clickButton('.');
      expect(getDisplayValue()).toBe('5.3');
    });

    it('should format decimal numbers correctly', () => {
      clickButton('1');
      clickButton('2');
      clickButton('3');
      clickButton('.');
      clickButton('4');
      clickButton('5');
      expect(getDisplayValue()).toBe('123.45');
    });
  });

  describe('Number Formatting', () => {
    it('should format large numbers with spaces as thousand separators', () => {
      clickButton('1');
      clickButton('2');
      clickButton('3');
      clickButton('4');
      clickButton('5');
      clickButton('6');
      clickButton('7');
      expect(normalizeSpaces(getDisplayValue())).toBe('1 234 567');
    });

    it('should use dot as decimal separator in formatted numbers', () => {
      // Input: 1000.5
      clickButton('1');
      clickButton('0');
      clickButton('0');
      clickButton('0');
      clickButton('.');
      clickButton('5');
      expect(normalizeSpaces(getDisplayValue())).toBe('1 000.5');
    });
  });

  describe('Basic Operations', () => {
    it('should add two numbers correctly', () => {
      clickButton('5');
      clickButton('+');
      clickButton('3');
      clickButton('=');
      expect(getDisplayValue()).toBe('8');
    });

    it('should subtract two numbers correctly', () => {
      clickButton('9');
      clickButton('−');
      clickButton('4');
      clickButton('=');
      expect(getDisplayValue()).toBe('5');
    });

    it('should multiply two numbers correctly', () => {
      clickButton('6');
      clickButton('×');
      clickButton('7');
      clickButton('=');
      expect(getDisplayValue()).toBe('42');
    });

    it('should divide two numbers correctly', () => {
      clickButton('8');
      clickButton('÷');
      clickButton('2');
      clickButton('=');
      expect(getDisplayValue()).toBe('4');
    });

    it('should handle division by zero', () => {
      clickButton('5');
      clickButton('÷');
      clickButton('0');
      clickButton('=');
      // Intl.NumberFormat displays Infinity as ∞ symbol
      expect(getDisplayValue()).toBe('∞');
    });
  });

  describe('Chained Operations', () => {
    it('should handle multiple operations in sequence', () => {
      clickButton('5');
      clickButton('+');
      clickButton('3');
      clickButton('×');
      expect(getDisplayValue()).toBe('8');
      
      clickButton('2');
      clickButton('=');
      expect(getDisplayValue()).toBe('16');
    });

    it('should continue calculation after equals', () => {
      clickButton('5');
      clickButton('+');
      clickButton('3');
      clickButton('=');
      clickButton('−');
      clickButton('2');
      clickButton('=');
      expect(getDisplayValue()).toBe('6');
    });
  });

  describe('Clear Function', () => {
    it('should clear display to 0', () => {
      clickButton('5');
      clickButton('9');
      clickButton('AC');
      expect(getDisplayValue()).toBe('0');
    });

    it('should clear ongoing operation', () => {
      clickButton('5');
      clickButton('+');
      clickButton('3');
      clickButton('AC');
      clickButton('2');
      expect(getDisplayValue()).toBe('2');
    });
  });

  describe('Backspace Function', () => {
    it('should remove last digit', () => {
      clickButton('1');
      clickButton('2');
      clickButton('3');
      clickButton('⌫');
      expect(getDisplayValue()).toBe('12');
    });

    it('should reset to 0 when all digits removed', () => {
      clickButton('5');
      clickButton('⌫');
      expect(getDisplayValue()).toBe('0');
    });

    it('should not affect display when waiting for operand', () => {
      clickButton('5');
      clickButton('+');
      clickButton('⌫');
      expect(getDisplayValue()).toBe('5');
    });
  });

  describe('Percent Function', () => {
    it('should convert number to percentage', () => {
      clickButton('5');
      clickButton('0');
      clickButton('%');
      expect(getDisplayValue()).toBe('0.5');
    });

    it('should handle percentage of decimal', () => {
      clickButton('2');
      clickButton('.');
      clickButton('5');
      clickButton('%');
      expect(getDisplayValue()).toBe('0.025');
    });
  });

  describe('Toggle Sign Function', () => {
    it('should toggle positive to negative', () => {
      clickButton('5');
      clickButton('±');
      expect(getDisplayValue()).toBe('-5');
    });

    it('should toggle negative to positive', () => {
      clickButton('5');
      clickButton('±');
      clickButton('±');
      expect(getDisplayValue()).toBe('5');
    });

    it('should handle toggle on zero', () => {
      clickButton('±');
      expect(getDisplayValue()).toBe('0');
    });
  });

  describe('Complex Calculations', () => {
    it('should calculate 15% tip on 80', () => {
      clickButton('8');
      clickButton('0');
      clickButton('×');
      clickButton('1');
      clickButton('5');
      clickButton('%');
      clickButton('=');
      expect(getDisplayValue()).toBe('12');
    });

    it('should handle negative result formatting', () => {
      clickButton('5');
      clickButton('−');
      clickButton('1');
      clickButton('0');
      clickButton('=');
      expect(getDisplayValue()).toBe('-5');
    });

    it('should handle large number calculation with formatting', () => {
      clickButton('9');
      clickButton('9');
      clickButton('9');
      clickButton('×');
      clickButton('9');
      clickButton('9');
      clickButton('9');
      clickButton('=');
      expect(normalizeSpaces(getDisplayValue())).toBe('998 001');
    });
  });

  describe('Edge Cases', () => {
    it('should handle equals without operation', () => {
      clickButton('5');
      clickButton('=');
      expect(getDisplayValue()).toBe('5');
    });

    it('should start new number after operation button', () => {
      clickButton('5');
      clickButton('+');
      clickButton('3');
      expect(getDisplayValue()).toBe('3');
    });

    it('should handle decimal after operation', () => {
      clickButton('5');
      clickButton('+');
      clickButton('.');
      // Add a number after decimal to verify it works
      clickButton('5');
      expect(getDisplayValue()).toBe('0.5');
    });
  });
});
