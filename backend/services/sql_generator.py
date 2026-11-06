from services.schema_service import (
    extract_schema,
    schema_to_text
)

from services.openrouter import ask_llm


def clean_sql(sql):
    sql = sql.replace("```sql", "")
    sql = sql.replace("```", "")
    return sql.strip()


def generate_sql(
    question,
    engine
):
    schema = extract_schema(engine)

    schema_context = schema_to_text(schema)
    print("Schema Context:\n", schema_context)

    prompt = f"""
You are an expert PostgreSQL engineer.

Rules:

1. Return ONLY SQL.
2. Do not explain.
3. Use only tables from the schema.
4. Never invent columns.
5. PostgreSQL syntax only.

Schema:

{schema_context}

Question:

{question}
"""

    sql = ask_llm(prompt)
    return clean_sql(sql)


def explain_query_error(question, sql, error):
    prompt = f"""
You are a helpful PostgreSQL support assistant.

Explain the query execution error below in simple, human-readable language.
Tell the user what most likely went wrong and give one practical next step.
Do not mention internal implementation details or speculate beyond the error.
Keep the response under 100 words.

User question:
{question}

SQL:
{sql}

Database error:
{error}
"""

    return ask_llm(prompt)
