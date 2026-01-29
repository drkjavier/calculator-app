import { describe, it, expect } from 'vitest';

/**
 * Utility functions extracted from Calculator component for testing
 */

// Count digits excluding decimal point
const countDigits = (str: string): number => {
  return str.replace(/[^0-9]/g, '').length;
};

// Format number with space as thousands separator using Intl.NumberFormat
const formatDisplay = (value: string): string => {
  const formatter = new Intl.NumberFormat('fr-FR', {
    useGrouping: true,
    maximumFractionDigits: 20,
  });
  
  return formatter.format(Number(value)).replace(/,/g, '.');
};

// Perform calculation
const performCalculation = (firstValue: number, secondValue: number, operation: string): number => {
  switch (operation) {
    case '+':
      return firstValue + secondValue;
    case '−':
      return firstValue - secondValue;
    case '×':
      return firstValue * secondValue;
    case '÷':
      return firstValue / secondValue;
    default:
      return secondValue;
  }
};

describe('Calculator Utilities', () => {
  describe('countDigits', () => {
    it('should count digits in simple number', () => {
      expect(countDigits('123')).toBe(3);
    });

    it('should exclude decimal point from count', () => {
      expect(countDigits('12.34')).toBe(4);
    });

    it('should count digits in zero', () => {
      expect(countDigits('0')).toBe(1);
    });

    it('should count digits in negative number', () => {
      expect(countDigits('-123')).toBe(3);
    });

    it('should handle large numbers', () => {
      expect(countDigits('1234567890')).toBe(10);
    });

    it('should handle decimals with many places', () => {
      expect(countDigits('1.23456789')).toBe(9);
    });

    it('should handle empty string', () => {
      expect(countDigits('')).toBe(0);
    });
  });

  describe('formatDisplay', () => {
    it('should format single digit without separator', () => {
      expect(formatDisplay('5')).toBe('5');
    });

    it('should format hundreds without separator', () => {
      expect(formatDisplay('999')).toBe('999');
    });

    it('should format thousands with space separator', () => {
      const result = formatDisplay('1000');
      // Intl.NumberFormat uses non-breaking space (U+202F), normalize for comparison
      expect(result.replace(/\s/g, ' ')).toBe('1 000');
    });

    it('should format millions with space separators', () => {
      const result = formatDisplay('1234567');
      expect(result.replace(/\s/g, ' ')).toBe('1 234 567');
    });

    it('should use dot as decimal separator', () => {
      const result = formatDisplay('1000.5');
      expect(result.replace(/\s/g, ' ')).toBe('1 000.5');
    });

    it('should handle decimal numbers', () => {
      expect(formatDisplay('123.456')).toBe('123.456');
    });

    it('should format negative numbers with space separator', () => {
      const result = formatDisplay('-1234');
      expect(result.replace(/\s/g, ' ')).toBe('-1 234');
    });

    it('should handle zero', () => {
      expect(formatDisplay('0')).toBe('0');
    });

    it('should handle decimal zero', () => {
      expect(formatDisplay('0.5')).toBe('0.5');
    });

    it('should handle very large numbers', () => {
      const result = formatDisplay('1000000000');
      expect(result.replace(/\s/g, ' ')).toBe('1 000 000 000');
    });

    it('should handle scientific notation results', () => {
      const result = formatDisplay('0.0001');
      expect(result).toContain('0.0001');
    });

    it('should preserve decimal precision', () => {
      expect(formatDisplay('123.456789')).toBe('123.456789');
    });
  });

  describe('performCalculation', () => {
    describe('Addition', () => {
      it('should add two positive numbers', () => {
        expect(performCalculation(5, 3, '+')).toBe(8);
      });

      it('should add negative and positive', () => {
        expect(performCalculation(-5, 3, '+')).toBe(-2);
      });

      it('should add two negative numbers', () => {
        expect(performCalculation(-5, -3, '+')).toBe(-8);
      });

      it('should add decimals', () => {
        expect(performCalculation(1.5, 2.3, '+')).toBeCloseTo(3.8);
      });

      it('should add zero', () => {
        expect(performCalculation(5, 0, '+')).toBe(5);
      });
    });

    describe('Subtraction', () => {
      it('should subtract two positive numbers', () => {
        expect(performCalculation(9, 4, '−')).toBe(5);
      });

      it('should subtract resulting in negative', () => {
        expect(performCalculation(3, 8, '−')).toBe(-5);
      });

      it('should subtract negative number', () => {
        expect(performCalculation(5, -3, '−')).toBe(8);
      });

      it('should subtract decimals', () => {
        expect(performCalculation(5.7, 2.3, '−')).toBeCloseTo(3.4);
      });

      it('should subtract zero', () => {
        expect(performCalculation(5, 0, '−')).toBe(5);
      });
    });

    describe('Multiplication', () => {
      it('should multiply two positive numbers', () => {
        expect(performCalculation(6, 7, '×')).toBe(42);
      });

      it('should multiply by negative', () => {
        expect(performCalculation(5, -3, '×')).toBe(-15);
      });

      it('should multiply two negatives', () => {
        expect(performCalculation(-4, -3, '×')).toBe(12);
      });

      it('should multiply decimals', () => {
        expect(performCalculation(2.5, 4, '×')).toBe(10);
      });

      it('should multiply by zero', () => {
        expect(performCalculation(5, 0, '×')).toBe(0);
      });

      it('should multiply by one', () => {
        expect(performCalculation(5, 1, '×')).toBe(5);
      });
    });

    describe('Division', () => {
      it('should divide two positive numbers', () => {
        expect(performCalculation(8, 2, '÷')).toBe(4);
      });

      it('should divide resulting in decimal', () => {
        expect(performCalculation(7, 2, '÷')).toBe(3.5);
      });

      it('should divide by negative', () => {
        expect(performCalculation(10, -2, '÷')).toBe(-5);
      });

      it('should divide two negatives', () => {
        expect(performCalculation(-10, -2, '÷')).toBe(5);
      });

      it('should divide decimals', () => {
        expect(performCalculation(5, 2, '÷')).toBe(2.5);
      });

      it('should handle division by zero', () => {
        expect(performCalculation(5, 0, '÷')).toBe(Infinity);
      });

      it('should divide zero by number', () => {
        expect(performCalculation(0, 5, '÷')).toBe(0);
      });
    });

    describe('Default operation', () => {
      it('should return second value for unknown operation', () => {
        expect(performCalculation(5, 3, 'unknown')).toBe(3);
      });

      it('should return second value for empty operation', () => {
        expect(performCalculation(5, 3, '')).toBe(3);
      });
    });
  });
});
