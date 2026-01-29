import { useState, useEffect } from 'react';
import './Calculator.css';

function Calculator() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<string | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);
  const [limitMessage, setLimitMessage] = useState<string>('');

  const MAX_DIGITS = 10;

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

  // Auto-hide message after 3 seconds
  useEffect(() => {
    if (limitMessage) {
      const timer = setTimeout(() => setLimitMessage(''), 3000);
      return () => clearTimeout(timer);
    }
  }, [limitMessage]);

  const handleNumber = (num: string) => {
    if (waitingForOperand) {
      setDisplay(num);
      setWaitingForOperand(false);
    } else {
      const digitCount = countDigits(display === '0' ? num : display + num);
      
      if (digitCount > MAX_DIGITS) {
        setLimitMessage(`Max ${MAX_DIGITS} digits allowed`);
        return;
      }

      setDisplay(display === '0' ? num : display + num);
    }
  };

  const handleDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (display.indexOf('.') === -1) {
      // Decimal doesn't count towards digit limit, so no need to check
      setDisplay(display + '.');
    }
  };

  const handleOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(String(inputValue));
    } else if (operation) {
      const currentValue = previousValue || '0';
      const newValue = performCalculation(parseFloat(currentValue), inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(String(newValue));
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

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

  const handleEquals = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const newValue = performCalculation(parseFloat(previousValue), inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForOperand(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const handleBackspace = () => {
    if (!waitingForOperand) {
      const newDisplay = display.slice(0, -1);
      setDisplay(newDisplay === '' ? '0' : newDisplay);
    }
  };

  const handlePercent = () => {
    const value = parseFloat(display);
    setDisplay(String(value / 100));
  };

  const handleToggleSign = () => {
    const value = parseFloat(display);
    setDisplay(String(value * -1));
  };

  const buttons = [
    { label: 'AC', onClick: handleClear, className: 'btn-function' },
    { label: '⌫', onClick: handleBackspace, className: 'btn-function' },
    { label: '%', onClick: handlePercent, className: 'btn-operator' },
    { label: '÷', onClick: () => handleOperation('÷'), className: 'btn-operator' },
    
    { label: '7', onClick: () => handleNumber('7'), className: 'btn-number' },
    { label: '8', onClick: () => handleNumber('8'), className: 'btn-number' },
    { label: '9', onClick: () => handleNumber('9'), className: 'btn-number' },
    { label: '×', onClick: () => handleOperation('×'), className: 'btn-operator' },
    
    { label: '4', onClick: () => handleNumber('4'), className: 'btn-number' },
    { label: '5', onClick: () => handleNumber('5'), className: 'btn-number' },
    { label: '6', onClick: () => handleNumber('6'), className: 'btn-number' },
    { label: '−', onClick: () => handleOperation('−'), className: 'btn-operator' },
    
    { label: '1', onClick: () => handleNumber('1'), className: 'btn-number' },
    { label: '2', onClick: () => handleNumber('2'), className: 'btn-number' },
    { label: '3', onClick: () => handleNumber('3'), className: 'btn-number' },
    { label: '+', onClick: () => handleOperation('+'), className: 'btn-operator' },
    
    { label: '±', onClick: handleToggleSign, className: 'btn-function' },
    { label: '0', onClick: () => handleNumber('0'), className: 'btn-number' },
    { label: '.', onClick: handleDecimal, className: 'btn-number' },
    { label: '=', onClick: handleEquals, className: 'btn-equals' },
  ];

  return (
    <div className="calculator">
      <div className="display-container">
        <div className="display">{formatDisplay(display)}</div>
        {limitMessage && <div className="limit-message">{limitMessage}</div>}
      </div>
      <div className="buttons">
        {buttons.map((btn, index) => (
          <button
            key={index}
            onClick={btn.onClick}
            className={`btn ${btn.className}`}
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Calculator;
