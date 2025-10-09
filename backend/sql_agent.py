from langchain_groq import ChatGroq
from langchain_community.utilities import SQLDatabase
from langchain_community.tools.sql_database.tool import QuerySQLDataBaseTool
from langchain_core.prompts import PromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_core.runnables import RunnablePassthrough
from sqlalchemy import create_engine
import os
from dotenv import load_dotenv

load_dotenv()
GROQ_API_KEY = os.getenv("GROQ_API_KEY")
DB_URL = os.getenv("DATABASE_URL")

#  Database
engine = create_engine(DB_URL)
db = SQLDatabase(engine)


llm = ChatGroq(
    groq_api_key=GROQ_API_KEY, 
    model_name="llama-3.1-8b-instant", 
    temperature=0
)



def get_schema(_):
    return db.get_table_info()

def clean_sql(text):
    return text.replace("```sql", "").replace("```", "").strip()


# Hum AI ko sikha rahe hain ki "Marketing" aur "marketing" ek hi cheez samjhe (ILIKE use kare).
sql_prompt = PromptTemplate.from_template(
    """You are a PostgreSQL expert. Given the database schema below, write a valid SQL query.
    
    CRITICAL RULES:
    1. When querying text columns (like names, departments), ALWAYS use 'ILIKE' for case-insensitive matching (e.g., department ILIKE '%marketing%').
    2. Return ONLY the raw SQL query. No Markdown, no explanations.
    
    SCHEMA:
    {schema}
    
    QUESTION: {question}
    
    SQL QUERY:"""
)

sql_generator_chain = (
    RunnablePassthrough.assign(schema=get_schema)
    | sql_prompt
    | llm
    | StrOutputParser()
    | clean_sql
)

execute_query = QuerySQLDataBaseTool(db=db)


# Hum AI ko example de rahe hain ki Table kaise banani hai taaki wo chipke nahi.
final_prompt = PromptTemplate.from_template(
    """Based on the User Question, SQL Query, and SQL Result, write a natural language answer.
    
    FORMATTING RULES:
    1. If the result is a list/multiple rows: YOU MUST generate a clean Markdown Table.
       - Use columns and pipes (|) correctly.
       - Example format:
         | Name | Department | Salary |
         |---|---|---|
         | Ravi | IT | 50000 |
    
    2. If the result is a single number/fact: (e.g., Count, Average, Sum), strictly write a simple sentence. Do NOT make a table for single numbers.
    
    Question: {question}
    SQL Query: {query}
    SQL Result: {result}
    
    Answer:"""
)

full_chain = (
    RunnablePassthrough.assign(query=sql_generator_chain)
    .assign(result=lambda x: execute_query.run(x["query"]))
    | final_prompt
    | llm
    | StrOutputParser()
)

def ask_database(question):
    try:
        print(f" Processing: {question}")
        response = full_chain.invoke({"question": question})
        return response
    except Exception as e:
        print(f" Error: {e}")
        return "I encountered an error. Please try rephrasing your question."