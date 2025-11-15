# Python AI Service

FastAPI service providing AI agent functionality using LangChain and OpenAI.

## Features

- **AI Agents**: Multiple specialized agents (Financial, Transaction, Predictive, Assistant)
- **LangChain Integration**: Powered by LangChain for agent orchestration
- **OpenAI GPT-4**: Uses GPT-4 for intelligent responses
- **FastAPI**: Modern, fast Python web framework
- **Async Support**: Fully async for better performance

## Setup

### Install Dependencies

```bash
pip install -r requirements.txt
```

### Environment Variables

Create a `.env` file:

```env
OPENAI_API_KEY=your_openai_api_key_here
PYTHON_ENV=development
PORT=8000
```

### Run Locally

```bash
# Development
uvicorn main:app --reload --host 0.0.0.0 --port 8000

# Production
uvicorn main:app --host 0.0.0.0 --port 8000
```

### Run with Docker

```bash
docker-compose up python-service
```

## API Endpoints

- `GET /` - Service info
- `GET /health` - Health check
- `POST /api/ai/chat` - Chat with AI agent
- `POST /api/ai/analyze-transactions` - Analyze transactions
- `POST /api/ai/agent-task` - Execute agent task
- `POST /api/ai/predict` - Predict expenses
- `GET /api/ai/agents` - List available agents
- `POST /api/ai/agent/{agent_id}/execute` - Execute with specific agent

## Available Agents

1. **Financial Advisor Agent** - Financial advice and analysis
2. **Transaction Analyzer Agent** - Transaction pattern analysis
3. **Predictive Analytics Agent** - Expense prediction and forecasting
4. **General Assistant Agent** - General purpose AI assistant

## Documentation

API documentation available at `http://localhost:8000/docs` when running.

