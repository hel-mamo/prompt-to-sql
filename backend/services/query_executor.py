from sqlalchemy import text

MAX_ROWS = 100

def execute_query(engine, sql: str):

    with engine.connect() as conn:

        result = conn.execute(text(sql))

        rows = result.fetchmany(MAX_ROWS)

        columns = result.keys()

        data = [
            dict(zip(columns, row))
            for row in rows
        ]

        return data