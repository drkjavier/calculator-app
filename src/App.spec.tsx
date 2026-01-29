import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  it('should render without crashing', () => {
    render(<App />);
    expect(screen.getByRole('button', { name: 'AC' })).toBeInTheDocument();
  });

  it('should render Calculator component', () => {
    render(<App />);
    
    // Check if calculator display is present
    const display = document.querySelector('.display');
    expect(display).toBeInTheDocument();
    expect(display).toHaveTextContent('0');
  });

  it('should have app container', () => {
    const { container } = render(<App />);
    const appDiv = container.querySelector('.app');
    
    expect(appDiv).toBeInTheDocument();
  });

  it('should render all calculator buttons within app', () => {
    render(<App />);
    
    // Verify essential calculator elements are rendered
    expect(screen.getByRole('button', { name: '=' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '+' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '1' })).toBeInTheDocument();
  });
});
