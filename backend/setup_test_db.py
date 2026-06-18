"""
Setup test database with sample schema for testing extract functionality
"""
from sqlalchemy import create_engine, Column, Integer, String, DateTime, Float, ForeignKey, Text
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from datetime import datetime
import os
from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://postgres:postgres@localhost:5432/test_db")

# Create engine
engine = create_engine(DATABASE_URL)
Base = declarative_base()

# Define test tables
class Users(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), unique=True, index=True)
    email = Column(String(100), unique=True, index=True)
    full_name = Column(String(100))
    created_at = Column(DateTime, default=datetime.utcnow)


class Products(Base):
    __tablename__ = "products"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), index=True)
    description = Column(Text)
    price = Column(Float)
    stock_quantity = Column(Integer)
    created_at = Column(DateTime, default=datetime.utcnow)


class Orders(Base):
    __tablename__ = "orders"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    total_amount = Column(Float)
    status = Column(String(20))
    created_at = Column(DateTime, default=datetime.utcnow)


class OrderItems(Base):
    __tablename__ = "order_items"
    
    id = Column(Integer, primary_key=True, index=True)
    order_id = Column(Integer, ForeignKey("orders.id"))
    product_id = Column(Integer, ForeignKey("products.id"))
    quantity = Column(Integer)
    unit_price = Column(Float)


def setup_database():
    """Create all tables"""
    print("Creating database tables...")
    Base.metadata.create_all(bind=engine)
    print("✅ Database tables created successfully!")
    
    # Insert sample data
    Session = sessionmaker(bind=engine)
    session = Session()
    
    try:
        # Check if data already exists
        if session.query(Users).count() == 0:
            print("Inserting sample data...")
            
            # Create sample users
            users = [
                Users(username="john_doe", email="john@example.com", full_name="John Doe"),
                Users(username="jane_smith", email="jane@example.com", full_name="Jane Smith"),
                Users(username="bob_wilson", email="bob@example.com", full_name="Bob Wilson"),
            ]
            session.add_all(users)
            session.commit()
            
            # Create sample products
            products = [
                Products(name="Laptop", description="High-performance laptop", price=999.99, stock_quantity=10),
                Products(name="Mouse", description="Wireless mouse", price=29.99, stock_quantity=50),
                Products(name="Keyboard", description="Mechanical keyboard", price=149.99, stock_quantity=25),
            ]
            session.add_all(products)
            session.commit()
            
            # Create sample orders
            orders = [
                Orders(user_id=1, total_amount=1029.98, status="completed"),
                Orders(user_id=2, total_amount=149.99, status="pending"),
            ]
            session.add_all(orders)
            session.commit()
            
            # Create sample order items
            order_items = [
                OrderItems(order_id=1, product_id=1, quantity=1, unit_price=999.99),
                OrderItems(order_id=1, product_id=2, quantity=1, unit_price=29.99),
                OrderItems(order_id=2, product_id=3, quantity=1, unit_price=149.99),
            ]
            session.add_all(order_items)
            session.commit()
            
            print("✅ Sample data inserted successfully!")
        else:
            print("ℹ️  Sample data already exists, skipping insertion")
            
    except Exception as e:
        print(f"❌ Error inserting data: {e}")
        session.rollback()
    finally:
        session.close()


if __name__ == "__main__":
    setup_database()
