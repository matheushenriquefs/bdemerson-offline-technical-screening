# Oil Rig ROI Calculator

A TypeScript-based calculator for analyzing Return on Investment (ROI) of oil rig drilling operations. This interactive CLI tool calculates profitability metrics including costs, production, and ROI percentage based on drilling periods.

## Features

- Calculate total operational costs (rig purchase + daily costs)
- Compute production metrics (wells drilled, barrels extracted)
- Analyze profitability (gross profit, net profit, ROI percentage)
- Interactive command-line interface with formatted output

## Prerequisites

- **Node.js**: 24.11.0
- **npm**: Latest version

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd bdemerson-offline-technical-screening
```

2. Install dependencies:
```bash
npm install
```

## Usage

Run the application:
```bash
node src/index.ts
```

## Project Structure

```
├── src/
│   ├── constants/        # Constants for commodities, dates, and oil metrics
│   ├── entities/         # OilRig entity class
│   ├── helpers/          # DateHelper utility
│   ├── index.ts          # Main entry point (CLI)
│   └── RoiCalculator.ts  # Core ROI calculation logic
├── tests/
│   └── unit/             # Unit tests
├── package.json
├── tsconfig.json
└── README.md
```

## Testing

Run the test suite:
```bash
npm test
```

## Technology Stack

- **TypeScript**
- **Vite**
- **Vitest**

