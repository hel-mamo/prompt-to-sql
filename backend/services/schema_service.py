from sqlalchemy import inspect

def extract_schema(engine):

    inspector = inspect(engine)

    schema = {}

    for table in inspector.get_table_names():

        columns = inspector.get_columns(table)

        schema[table] = [
            col["name"]
            for col in columns
        ]

    return schema

def schema_to_text(schema):

    lines = []

    for table, cols in schema.items():
        lines.append(
            f"Table: {table}"
        )
        lines.append(
            f"Columns: {', '.join(cols)}"
        )
        lines.append("")

    return "\n".join(lines)