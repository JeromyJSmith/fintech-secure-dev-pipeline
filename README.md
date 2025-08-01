# Fintech Secure Development Pipeline

A secure development workspace for fintech applications featuring microservices architecture and comprehensive security measures.

## Services

### Payments API
- **Technology**: Node.js 18
- **Package Manager**: pnpm
- **Port**: 3000
- **Purpose**: Secure payment processing and transaction management

### Risk Engine
- **Technology**: Python 3.11
- **Package Manager**: uv
- **Port**: 8000
- **Purpose**: Risk assessment and fraud detection

## Getting Started

### Prerequisites
- Node.js 18+
- Python 3.11+
- pnpm
- uv

### Setup

#### Payments API
```bash
cd payments-api
pnpm install
pnpm dev
```

#### Risk Engine
```bash
cd risk-engine
uv sync
uv run python -m risk_engine.main
```

## Security Features

- Pre-commit hooks for security scanning
- Automated linting and testing
- Dependency vulnerability scanning
- Code quality enforcement

## Development Workflow

1. Clone the repository
2. Set up both services
3. Run tests: `pnpm test` (payments-api) and `uv run pytest` (risk-engine)
4. Development servers will run with hot-reload enabled

## API Endpoints

### Payments API (Port 3000)
- `GET /health` - Health check
- `GET /api/payments` - Payment service status

### Risk Engine (Port 8000)
- `GET /health` - Health check
- `POST /api/risk-analysis` - Risk analysis endpoint

## Contributing

This project uses Claude Code hooks for enhanced development experience and security compliance.
