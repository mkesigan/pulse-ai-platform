# 🚀 PulseAI Platform

Enterprise AI-powered market intelligence and autonomous investment analysis platform.

## 📌 Overview

PulseAI is an enterprise-grade AI platform that continuously monitors financial markets, collects news, performs vector search, generates AI-powered reports, analyzes sentiment, calculates risk, and provides intelligent investment recommendations.

The platform combines autonomous AI agents, Retrieval-Augmented Generation (RAG), vector databases, and modern full-stack web technologies.

---

## ✨ Features

### 🔐 Authentication
- JWT Authentication
- User Registration & Login
- Protected Routes

### 📊 Dashboard
- Live KPI Cards
- Pulse Score
- Sentiment Trend Charts
- AI Recommendation Card
- Recent Agent Runs
- Notification Center

### 🤖 Intelligence Center
- AI Chat Assistant
- Conversation History
- Markdown Rendering
- Source References
- Conversation Detail Page

### 📄 Report Management
- AI-generated Reports
- Report Detail View
- PDF Export
- CSV Export
- Advanced Filtering

### 👁 Watchlists
- Add/Delete Symbols
- Search Watchlists
- AI Monitoring

### 🚨 Alerts & Notifications
- AI-generated Alerts
- Read/Unread Notifications
- Notification Dropdown
- Dashboard Badge Sync

### ⚙️ Autonomous AI Agents
- News Collection
- Embedding Generation
- RAG Retrieval
- Report Generation
- Sentiment Analysis
- Risk Assessment
- Decision Recommendation

---

## 🏗 Architecture

Frontend:
- Next.js 16
- React
- TypeScript
- Tailwind CSS
- React Query
- Zustand

Backend:
- FastAPI
- SQLAlchemy
- PostgreSQL
- LangChain
- LangGraph
- ChromaDB
- Groq LLM

AI Components:
- RAG Pipeline
- Vector Search
- Autonomous AI Agents
- Sentiment Analysis
- Risk Engine

---

## 📁 Project Structure

```text
PULSE-AI/
├── backend/
├── frontend/
├── docker-compose.yml
├── README.md
└── .gitignore
```

---

## 🚀 Running Locally

### Backend

```bash
cd backend
uvicorn app.main:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open:

```
http://localhost:3000
```

Swagger API:

```
http://localhost:8000/docs
```

---


## 👨‍💻 Tech Stack

| Category | Technology |
|-----------|------------|
| Frontend | Next.js, React, Tailwind CSS |
| Backend | FastAPI |
| Database | PostgreSQL |
| AI | LangChain, LangGraph, Groq |
| Vector DB | ChromaDB |
| Authentication | JWT |
| Deployment | Docker, Nginx |
| Version Control | Git & GitHub |


