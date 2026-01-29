# Calculator App - Developer Documentation

## Project Overview

A modern, responsive calculator application built with React and TypeScript. This project demonstrates best practices in modern web development with a focus on type safety, testing, and developer experience.

### Key Features

- **Basic Arithmetic Operations**: Addition, subtraction, multiplication, and division
- **Input Validation**: Enforces a 10-digit limit with user feedback
- **Smart Display Formatting**: Automatic number formatting with thousands separators
- **Decimal Support**: Handles decimal point input and calculations
- **Clear Functionality**: Full reset (AC) and backspace operations
- **Auto-dismissing Messages**: Limit notifications automatically disappear after 3 seconds
- **Responsive Design**: Works across different screen sizes
- **Comprehensive Testing**: Unit tests with React Testing Library and Vitest

## Technical Stack

### Core Technologies
- **React 19.2.0** - UI framework
- **TypeScript 5.9.3** - Type-safe JavaScript
- **Vite 7.2.4** - Build tool and development server

### Development Tools
- **ESLint** - Code linting with TypeScript-aware rules
- **Vitest 4.0.18** - Fast unit test framework
- **React Testing Library 16.3.2** - Component testing utilities
- **jsdom 27.4.0** - DOM implementation for testing

### Build System
- **Vite** with React plugin for fast HMR (Hot Module Replacement)
- **TypeScript compiler** for type checking during build

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher recommended)
- npm (comes with Node.js)

### Installation

Clone the repository and install dependencies:

```bash
npm install
```

### Running the Development Server

Start the development server with hot module replacement:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is occupied).

### Building for Production

Create an optimized production build:

```bash
npm run build
```

The build output will be generated in the `dist/` directory.

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

### Running Tests

Run all tests once:

```bash
npm test -- --run
```

Run tests in watch mode (for development):

```bash
npm test
```

Run tests with UI interface:

```bash
npm run test:ui
```

Generate test coverage report:

```bash
npm run test:coverage
```

### Linting

Check code quality with ESLint:

```bash
npm run lint
```

## Project Structure

```
calculator-app/
├── public/              # Static assets
├── src/
│   ├── assets/         # Images and other assets
│   ├── App.tsx         # Main application component
│   ├── App.css         # Application styles
│   ├── Calculator.tsx  # Calculator component logic
│   ├── Calculator.css  # Calculator styles
│   ├── main.tsx        # Application entry point
│   ├── index.css       # Global styles
│   ├── test-setup.ts   # Test environment configuration
│   ├── *.spec.tsx      # Component test files
│   └── utils.spec.ts   # Utility function tests
├── index.html          # HTML entry point
├── package.json        # Project dependencies and scripts
├── vite.config.ts      # Vite configuration
├── tsconfig.json       # TypeScript configuration
└── eslint.config.js    # ESLint configuration
```

## Usage Guide

### Basic Operations

1. **Entering Numbers**: Click number buttons (0-9) to input values
2. **Decimal Input**: Click the "." button to add a decimal point
3. **Arithmetic Operations**: 
   - Click "+" for addition
   - Click "−" for subtraction
   - Click "×" for multiplication
   - Click "÷" for division
4. **Calculate Result**: Click "=" to execute the calculation
5. **Clear All**: Click "AC" to reset the calculator
6. **Backspace**: Click "⌫" to delete the last digit

### Input Limits

- Maximum of 10 digits allowed (excluding decimal point)
- Attempting to exceed this limit shows a temporary message: "Max 10 digits allowed"
- The message automatically disappears after 3 seconds

### Display Formatting

Numbers are automatically formatted with space as thousands separator for better readability (e.g., "1 234 567.89").

### Calculation Flow

1. Enter first number
2. Select operation (+, −, ×, ÷)
3. Enter second number
4. Press "=" to see result
5. Result can be used as the first number for the next operation

### Example Calculations

**Simple Addition:**
```
5 + 3 = 8
```

**Chain Operations:**
```
10 + 5 = 15
(result displayed)
× 2 = 30
```

**Decimal Calculations:**
```
12.5 ÷ 2 = 6.25
```

## Development Guidelines

### Code Style

- Follow TypeScript best practices
- Use functional components with hooks
- Maintain component isolation (separate logic and presentation when possible)
- Write tests for all components and utility functions

### Testing Strategy

- **Unit Tests**: Test individual components and functions
- **Integration Tests**: Test user interactions with the calculator
- **Coverage Goal**: Aim for high test coverage on critical logic

### Adding New Features

1. Create feature branch from main
2. Implement feature with TypeScript types
3. Write corresponding tests
4. Ensure all tests pass (`npm test -- --run`)
5. Run linter (`npm run lint`)
6. Build successfully (`npm run build`)
7. Submit for review

## Troubleshooting

### Development Server Won't Start

- Ensure port 5173 is available
- Check Node.js version compatibility
- Try deleting `node_modules` and reinstalling: `rm -rf node_modules && npm install`

### Build Errors

- Run `npm run lint` to check for code issues
- Verify all TypeScript errors are resolved
- Check that all dependencies are installed

### Test Failures

- Ensure you're using the correct Node.js version
- Clear test cache if needed
- Check that test setup file is properly configured

## License

This project is private and not currently licensed for public use.

## Additional Resources

- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Vite Documentation](https://vite.dev/)
- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/react)
