# 📊 Talk-to-DB: Autonomous SQL Intelligence Agent

**Video Demo:** 👉 [https://www.linkedin.com/posts/ravi07gupta_dataengineering-sql-ai-activity-7401484035920867328-Dieq?utm_source=share&utm_medium=member_desktop&rcm=ACoAADOhl60BaS10lvebXhX-PE-fE1AagkMBrUI]

### 📌 Project Overview

**Talk-to-DB** is an enterprise-grade **Autonomous AI Data Analyst** designed to bridge the gap between non-technical stakeholders (CEOs, Managers) and complex databases. Instead of waiting for data analysts to write SQL queries, users can ask questions in plain English, and the agent autonomously executes the logic on a live **PostgreSQL Database**.

Unlike standard RAG systems that search static text, this agent performs **Real-Time Business Intelligence (BI)**. It intelligently inspects database schemas, writes syntactically correct SQL, handles execution errors via self-correction, and renders results into structured **Markdown Tables** for instant decision-making.

-----

### ✨ Key Features

#### 🧠 **Autonomous SQL Generation**

Engineered a **LangChain-based architecture** that translates natural language into optimized SQL queries (`ORDER BY salary DESC LIMIT 1`).

#### 🛡️ **Self-Healing & Schema Awareness**

Implemented a robust **Error Handling Loop**. If the agent writes an incorrect query, it captures the SQL error, analyzes the schema again, corrects the syntax, and retries automatically—mimicking a human developer.

#### 📊 **Dynamic Visualization Engine**

The frontend utilizes **React Markdown & GFM (GitHub Flavored Markdown)** to automatically detect list-based data and render it into clean, interactive tables, while keeping single-value answers concise.

#### 🌐 **Domain Agnostic Architecture**

Designed a flexible backend that adapts to **ANY** relational database schema without code changes.

  * **Scenario A:** IoT & Fire Safety Logs
  * **Scenario B:** HR & Employee Management
  * **Scenario C:** E-Commerce Inventory & Sales

#### 🔒 **Enterprise Security Guardrails**

  * **Read-Only Access:** The LLM is restricted from executing `DROP`, `DELETE`, or `ALTER` commands.
  * **Input Sanitization:** Prevents SQL Injection through strictly scoped prompt engineering.

-----

### 🏗️ Architecture Diagram (Conceptual)

The system operates via a decoupled **FastAPI + React** architecture:

1.  **User Input:** React UI sends natural language query to Backend.
2.  **Schema Inspection:** The Agent first connects to **PostgreSQL** to understand Table Names & Columns.
3.  **Reasoning Layer (Llama-3):** The LLM generates a SQL query based on the schema and user intent.
4.  **Execution & Correction:**
      * *Success:* Query runs -\> Data fetched.
      * *Fail:* Error caught -\> Query rewritten -\> Retry.
5.  **Response Generation:** Data is formatted into a Markdown Table or Summary and sent to the Frontend.

-----

### 🛠️ Tech Stack

| Layer | Tools & Frameworks |
| :--- | :--- |
| **Backend** | Python 3.10, FastAPI, LangChain (Core/Community), SQLAlchemy |
| **Database** | PostgreSQL (NeonDB / Local), SQLite (for testing) |
| **AI Model** | Llama-3.1-8b (via Groq Cloud) for sub-second SQL generation |
| **Frontend** | React.js (Vite), Axios, React-Markdown, Lucide Icons |
| **Deployment** | Render (Backend API), Vercel (Frontend Hosting) |

-----

### 🧠 Core Workflow: The Logic Flow

When a user asks a question, the system follows a strict **Chain of Thought** to ensure accuracy:

#### 🔵 Phase 1: Schema Understanding

The Agent runs `get_table_info()` to map the database.

  * *Example:* It learns that `sales` table has `product_id` and `amount`, while `products` table has `category`.

#### 🟢 Phase 2: SQL Generation & Guardrails

The **Prompt Engine** applies critical rules:

1.  **Case Insensitivity:** Forces the use of `ILIKE` for text matching (e.g., finding "marketing" vs "Marketing").
2.  **Hallucination Check:** Ensures column names exist in the schema before writing the query.

#### 🟠 Phase 3: Execution & Self-Correction

The `QuerySQLDataBaseTool` executes the query.

  * **Scenario:** If the Agent tries to query a non-existent column, the Database throws an error.
  * **Self-Correction:** The Agent reads the error, looks at the schema again, fixes the column name, and re-runs the query instantly.

#### 🟣 Phase 4: Final Presentation

The raw data (Rows/Columns) is passed to a final formatting prompt:

  * **If List:** Generates a Markdown Table (`| Name | Role |...`).
  * **If Single Value:** Generates a concise sentence.

-----

### 🚀 How to Run Locally

**1. Clone the Repository**

```bash
git clone https://github.com/Ravigupta9968/Talk-to-DB-SQL-Agent.git
cd Talk-to-DB-SQL-Agent
```

**2. Backend Setup**

```bash
cd backend
python -m venv venv
# Activate venv (Windows: venv\Scripts\activate | Mac: source venv/bin/activate)
pip install -r requirements.txt
```

**3. Database Setup (Seeding)**

```bash
# This script populates the database with dummy IoT/HR/Sales data
python database.py
```

**4. Start Server**

```bash
python main.py
# Server runs at http://localhost:8000
```

**5. Frontend Setup**

```bash
cd frontend
npm install
npm run dev
```

-----

### 🔮 Future Roadmap

  * **Chart Integration:** Using Recharts to auto-generate Bar/Line graphs for trend questions.
  * **Voice Interface:** Allowing CEOs to speak questions instead of typing.
  * **Multi-DB Support:** Connecting MySQL and Snowflake simultaneously.

-----
*Bridging the gap between Raw Data and Decision Makers.*
