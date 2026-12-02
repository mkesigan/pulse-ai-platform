# 🚀 PulseAI — Autonomous Market Intelligence Platform

**An AI-powered market intelligence platform that transforms financial news into actionable insights through Agentic AI, Retrieval-Augmented Generation (RAG), and autonomous workflows.**

PulseAI automates financial news monitoring, market sentiment analysis, risk assessment, AI-powered reporting, and investment research through an integrated full-stack application.

---

## 📌 Overview

Financial markets generate enormous amounts of information across news platforms and data sources. Manually monitoring, interpreting, and evaluating this information can be time-consuming and challenging.

**PulseAI addresses this problem through an autonomous market intelligence pipeline.**

The platform collects financial news, processes and stores information, generates embeddings, retrieves relevant context, and uses Large Language Models (LLMs) to produce market intelligence reports and recommendations.

It also provides an interactive AI research assistant that allows users to explore market information through conversational queries.

### 🎯 Core Workflow

```text
Financial News Sources
        ↓
Automated News Collection
        ↓
Text Processing & Embeddings
        ↓
Qdrant Vector Database
        ↓
Semantic Retrieval & RAG
        ↓
LangGraph AI Workflows
        ↓
Sentiment & Risk Analysis
        ↓
Investment Recommendations
        ↓
Interactive Dashboard
```

---

## ✨ Key Features

### 🔐 Authentication & Security
- User registration and login
- JWT-based authentication
- Password hashing
- Protected frontend routes
- Authenticated API requests

### 📊 Market Intelligence Dashboard
- Market intelligence overview
- KPI cards and Pulse Score
- Sentiment trend visualization
- AI-generated recommendations
- Recent agent execution history
- Market alerts and notifications

### 🤖 AI Intelligence Center
- Interactive AI research assistant
- Retrieval-Augmented Generation (RAG)
- Context-aware responses using retrieved financial news
- Semantic search through vector embeddings
- Source references for AI responses
- Conversation history and persistence

### 📄 AI Report Generation
- Automated market report generation
- Market summaries and sentiment analysis
- Risk-level assessment
- BUY / HOLD / SELL recommendations
- Report detail pages
- PDF and CSV export

### 👁 Watchlist Management
- Add and remove financial assets
- Search and manage watchlists
- Monitor supported market symbols
- Automated intelligence processing

### 🚨 Alerts & Notifications
- Automated market alerts
- Negative sentiment alerts
- Risk-related notifications
- Read/unread notification management
- Dashboard notification indicators

### ⚙️ Autonomous AI Workflows

PulseAI uses LangGraph to coordinate modular AI processing stages.

```text
News Collection
      ↓
Embedding Generation
      ↓
Report Generation
      ↓
Sentiment Analysis
      ↓
Risk Assessment
      ↓
Decision Generation
      ↓
Alert Generation
```

The workflow connects multiple intelligence-processing stages into an orchestrated pipeline.

---

## 🧠 AI & RAG Architecture

### Retrieval-Augmented Generation

PulseAI integrates RAG to ground AI-generated responses in retrieved financial news and market information.

**Retrieval workflow:**

```text
        News Articles
              ↓
       Embedding Model
              ↓
       Vector Embeddings
              ↓
       Qdrant Database
              ↓
        User Question
              ↓
       Semantic Search
              ↓
      Relevant Context
              ↓
        Groq LLM
         (Llama 3)
              ↓
      Contextual Response
```

### Agentic AI with LangGraph

The platform uses LangGraph to organize the market intelligence workflow into modular processing nodes.

Core workflow stages include:

- News collection
- Embedding generation
- AI report generation
- Sentiment analysis
- Risk assessment
- Decision generation
- Alert generation

This approach makes the workflow modular and easier to maintain and extend.

### Market Intelligence Processing

The platform combines multiple analytical outputs:

| Component | Responsibility |
|---|---|
| News Service | Collects and stores financial news |
| Embedding Service | Converts article content into vector representations |
| RAG Pipeline | Retrieves relevant market context |
| Sentiment Service | Identifies positive, neutral, and negative sentiment |
| Risk Engine | Evaluates market risk levels |
| Decision Engine | Generates BUY / HOLD / SELL recommendations |
| Alert Service | Generates market-related alerts |

---

## 🏗️ System Architecture

```text
                 USER
                   |
                   ▼
          Next.js Frontend
                   |
                   ▼
             FastAPI
              Backend
                   |
          ┌────────┼─────────┐
          ▼        ▼         ▼
      PostgreSQL  Qdrant   AI Services
          |        |         |
          |        |      Groq LLM
          |        |      Llama 3
          |        |         |
          └────────┼─────────┘
                   |
              LangGraph
            AI Workflows
                   |
                   ▼
          Market Intelligence
```

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Programming Language | Python, TypeScript |
| Frontend | Next.js 16, React, Tailwind CSS |
| Backend | FastAPI |
| API Development | REST APIs, Swagger, OpenAPI |
| AI Orchestration | LangGraph |
| Generative AI | Groq API, Llama 3 |
| AI Architecture | RAG, Agentic RAG, Embeddings |
| Vector Database | Qdrant |
| Relational Database | PostgreSQL |
| ORM | SQLAlchemy |
| Database Migrations | Alembic |
| Authentication | JWT |
| Data Visualization | Recharts |
| Containerization | Docker, Docker Compose |
| Version Control | Git, GitHub |

---

## 📁 Project Structure

```text
PULSE-AI/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── agents/
│   │   └── main.py
│   │
│   └── ...
│
├── frontend/
│   ├── app/
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   └── ...
│
├── docker-compose.yml
├── README.md
└── .gitignore
```

*Note: The directory structure above is illustrative. Adjust it to match the actual repository.*

---

## 🚀 Getting Started

### Prerequisites

- Python
- Node.js and npm
- PostgreSQL
- Qdrant
- Docker and Docker Compose (for containerized execution)
- Groq API key

### 1. Clone the Repository

```bash
git clone https://github.com/mkesigan/pulse-ai-platform.git

cd pulse-ai-platform
```

### 2. Backend Setup

```bash
cd backend

# Create a virtual environment
python -m venv venv

# Activate on Windows
venv\Scripts\activate

# Install project dependencies
pip install -r requirements.txt

# Start the backend
uvicorn app.main:app --reload
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend

npm install

npm run dev
```

### 4. Access the Application

| Service | URL |
|---|---|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:8000 |
| Swagger Documentation | http://localhost:8000/docs |

### 5. Docker Deployment

If your Docker Compose configuration includes all required services:

```bash
docker compose up --build
```

---

## 🔑 Environment Configuration

Configure the required environment variables using your project's environment files.

Example variable names:

```env
DATABASE_URL=
QDRANT_URL=
GROQ_API_KEY=
SECRET_KEY=
```

Use the actual variable names expected by your application. Never commit API keys, passwords, JWT secrets, or other credentials to GitHub.

---

## 🧪 Testing & Validation

The project includes testing and validation across major application components:

- Backend API testing
- Authentication testing
- Frontend functionality testing
- Dashboard and report testing
- AI intelligence functionality testing
- Docker container testing

---

## 🔮 Future Improvements

- Real-time financial market data integration
- Advanced multi-agent collaboration
- Improved risk prediction models
- Automated model evaluation
- Enhanced AI response evaluation
- Production monitoring and observability
- Scalable deployment infrastructure

---

## ⚠️ Disclaimer

PulseAI is an educational and technical market intelligence project. Its AI-generated analysis and BUY / HOLD / SELL recommendations are informational outputs and should not be treated as professional financial advice.

---

## 👨‍💻 Author

**Kesigan Mukuntharathan**

AI/ML Engineer Intern | Data Science Undergraduate at SLIIT | Generative AI & MLOps Enthusiast

- GitHub: [@mkesigan](https://github.com/mkesigan)
- LinkedIn: [Kesigan Mukuntharathan](https://www.linkedin.com/in/kesigan-mukuntharathan-a06447271)
- Email: kesigan2308@gmail.com

---
