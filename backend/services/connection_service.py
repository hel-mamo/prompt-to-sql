from sqlalchemy import create_engine

def create_db_engine(config):

    connection_string = (
        f"postgresql://"
        f"{config.username}:"
        f"{config.password}@"
        f"{config.host}:"
        f"{config.port}/"
        f"{config.database}"
    )

    return create_engine(connection_string)