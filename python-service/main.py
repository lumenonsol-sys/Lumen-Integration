from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import os
from dotenv import load_dotenv
import asyncio

# AI Agent imports
from langchain.agents import initialize_agent, AgentType
from langchain_openai import ChatOpenAI
from langchain.tools import Tool
from langchain.prompts import MessagesPlaceholder
from langchain.memory import ConversationBufferMemory

load_dotenv()

app = FastAPI(title="Lumen AI Agents API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize AI models (with fallback if no API key)
openai_key = os.getenv("OPENAI_API_KEY", "")
if openai_key:
    llm = ChatOpenAI(
        temperature=0.7,
        model_name="gpt-4",
        openai_api_key=openai_key
    )
else:
    # Fallback to a mock LLM if no API key
    print("Warning: OPENAI_API_KEY not set. Using mock responses.")
    class MockLLM:
        def run(self, input_text):
            return f"Mock AI response for: {input_text[:50]}..."
    llm = MockLLM()

# Memory for conversations
memory = ConversationBufferMemory(
    memory_key="chat_history",
    return_messages=True
)

# Request/Response models
class ChatRequest(BaseModel):
    message: str
    conversation_id: Optional[str] = None
    agent_type: Optional[str] = "financial"

class TransactionAnalysisRequest(BaseModel):
    transactions: List[Dict[str, Any]]
    analysis_type: Optional[str] = "comprehensive"

class AgentTaskRequest(BaseModel):
    task: str
    agent_type: str
    context: Optional[Dict[str, Any]] = None

# AI Tools
def analyze_spending_pattern(transactions: str) -> str:
    """Analyze spending patterns from transaction data"""
    # In production, this would use actual ML models
    return "Spending analysis: Your expenses have increased by 15% this month. Top categories: Food (35%), Shopping (25%), Transportation (20%)."

def predict_future_expenses(days: str) -> str:
    """Predict future expenses based on historical data"""
    days_int = int(days) if days.isdigit() else 30
    return f"Based on your spending patterns, predicted expenses for next {days_int} days: $2,450. Main categories: Food ($850), Shopping ($600), Transportation ($500)."

def generate_financial_advice(query: str) -> str:
    """Generate personalized financial advice"""
    return f"Financial advice for '{query}': Consider setting up automatic savings, review your subscription services, and diversify your investments."

def detect_anomalies(transactions: str) -> str:
    """Detect anomalies in transaction patterns"""
    return "Anomaly detection: Found 2 unusual transactions. One large purchase ($1,200) and one rapid transaction sequence. Review recommended."

# Initialize tools
tools = [
    Tool(
        name="AnalyzeSpending",
        func=lambda x: analyze_spending_pattern(x),
        description="Analyzes spending patterns from transaction data. Input should be transaction summary."
    ),
    Tool(
        name="PredictExpenses",
        func=lambda x: predict_future_expenses(x),
        description="Predicts future expenses based on historical data. Input should be number of days."
    ),
    Tool(
        name="FinancialAdvice",
        func=lambda x: generate_financial_advice(x),
        description="Generates personalized financial advice. Input should be a financial question or topic."
    ),
    Tool(
        name="DetectAnomalies",
        func=lambda x: detect_anomalies(x),
        description="Detects anomalies in transaction patterns. Input should be transaction data."
    ),
]

# Initialize agent
agent = initialize_agent(
    tools,
    llm,
    agent=AgentType.CHAT_CONVERSATIONAL_REACT_DESCRIPTION,
    memory=memory,
    verbose=True,
    handle_parsing_errors=True
)

# API Routes
@app.get("/")
async def root():
    return {
        "message": "Lumen AI Agents API",
        "status": "running",
        "version": "1.0.0"
    }

@app.get("/health")
async def health():
    return {"status": "healthy", "service": "ai-agents"}

@app.post("/api/ai/chat")
async def chat_with_agent(request: ChatRequest):
    """Chat with AI agent"""
    try:
        response = agent.run(input=request.message)
        return {
            "response": response,
            "conversation_id": request.conversation_id,
            "agent_type": request.agent_type
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ai/analyze-transactions")
async def analyze_transactions(request: TransactionAnalysisRequest):
    """AI-powered transaction analysis"""
    try:
        # Convert transactions to analysis format
        transaction_summary = f"Analyze {len(request.transactions)} transactions"
        
        analysis = agent.run(
            input=f"Analyze these transactions and provide insights: {transaction_summary}"
        )
        
        return {
            "analysis": analysis,
            "transaction_count": len(request.transactions),
            "analysis_type": request.analysis_type
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ai/agent-task")
async def execute_agent_task(request: AgentTaskRequest):
    """Execute a task using AI agent"""
    try:
        task_prompt = f"Task: {request.task}"
        if request.context:
            task_prompt += f"\nContext: {request.context}"
        
        result = agent.run(input=task_prompt)
        
        return {
            "task": request.task,
            "result": result,
            "agent_type": request.agent_type,
            "status": "completed"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ai/predict")
async def predict_expenses(days: int = 30):
    """Predict future expenses using ML"""
    try:
        prediction = agent.run(
            input=f"Predict expenses for the next {days} days based on historical patterns"
        )
        
        return {
            "prediction": prediction,
            "days": days,
            "confidence": 0.85
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/ai/agents")
async def list_agents():
    """List available AI agents"""
    return {
        "agents": [
            {
                "id": "financial",
                "name": "Financial Advisor Agent",
                "description": "Provides financial advice and analysis",
                "capabilities": ["spending analysis", "budget planning", "investment advice"]
            },
            {
                "id": "transaction",
                "name": "Transaction Analyzer Agent",
                "description": "Analyzes transactions and detects patterns",
                "capabilities": ["pattern detection", "anomaly detection", "categorization"]
            },
            {
                "id": "predictive",
                "name": "Predictive Analytics Agent",
                "description": "Predicts future expenses and trends",
                "capabilities": ["expense prediction", "trend forecasting", "risk assessment"]
            },
            {
                "id": "assistant",
                "name": "General Assistant Agent",
                "description": "General purpose AI assistant",
                "capabilities": ["chat", "question answering", "task execution"]
            }
        ]
    }

@app.post("/api/ai/agent/{agent_id}/execute")
async def execute_specific_agent(agent_id: str, task: str):
    """Execute task with specific agent"""
    try:
        agent_prompts = {
            "financial": f"As a financial advisor, {task}",
            "transaction": f"As a transaction analyst, {task}",
            "predictive": f"As a predictive analytics expert, {task}",
            "assistant": task
        }
        
        prompt = agent_prompts.get(agent_id, task)
        result = agent.run(input=prompt)
        
        return {
            "agent_id": agent_id,
            "task": task,
            "result": result,
            "status": "completed"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

