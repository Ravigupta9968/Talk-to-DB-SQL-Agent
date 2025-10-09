from sqlalchemy import create_engine, Column, Integer, String, Float, Date, ForeignKey, DateTime, text
from sqlalchemy.orm import declarative_base, sessionmaker
from datetime import datetime, timedelta
import random
import os
from dotenv import load_dotenv

load_dotenv()
DB_URL = os.getenv("DATABASE_URL")

engine = create_engine(DB_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def clean_db():
    """
    Purane tables ko zabardasti (CASCADE) delete karta hai
    taaki Foreign Key error na aaye.
    """
    with engine.connect() as conn:
        conn.execute(text("DROP TABLE IF EXISTS sales CASCADE"))
        conn.execute(text("DROP TABLE IF EXISTS products CASCADE"))
        conn.execute(text("DROP TABLE IF EXISTS orders CASCADE"))
        conn.execute(text("DROP TABLE IF EXISTS iot_devices CASCADE"))
        conn.execute(text("DROP TABLE IF EXISTS device_logs CASCADE"))
        conn.execute(text("DROP TABLE IF EXISTS company_finances CASCADE"))
        conn.execute(text("DROP TABLE IF EXISTS employees CASCADE"))
        conn.commit()
    print(" Database Cleaned (Old tables removed).")

# SCENARIO 1: company (IoT & Finance)

class IoTDevice(Base):
    __tablename__ = "iot_devices"
    id = Column(Integer, primary_key=True, index=True)
    device_id = Column(String)
    location = Column(String)
    status = Column(String)

class FinancialRecord(Base):
    __tablename__ = "company_finances"
    id = Column(Integer, primary_key=True, index=True)
    category = Column(String)
    amount = Column(Float)

def seed_company_data():
    clean_db() 
    Base.metadata.create_all(bind=engine)
    session = SessionLocal()
    
    print(" Seeding Company Data (Fire Alarms)...")
    
    devices = [
        IoTDevice(device_id="FA-001", location="Server Room", status="Active"),
        IoTDevice(device_id="FA-003", location="Warehouse", status="Faulty"),
        IoTDevice(device_id="FA-005", location="Lobby", status="Offline"),
    ]
    
    finances = [
        FinancialRecord(category="Revenue", amount=50000.0),
        FinancialRecord(category="Server Cost", amount=1200.50),
        FinancialRecord(category="R&D Expense", amount=5000.0),
    ]
    
    session.add_all(devices + finances)
    session.commit()
    print("Done, company Data Loaded!")


# SCENARIO 2: E-COMMERCE data (Products & Sales)

class Product(Base):
    __tablename__ = "products"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    category = Column(String)
    price = Column(Float)
    stock = Column(Integer)

class Order(Base):
    __tablename__ = "sales"
    id = Column(Integer, primary_key=True, index=True)
    product_name = Column(String)
    quantity = Column(Integer)
    amount = Column(Float)
    order_date = Column(Date)

def seed_ecommerce_data():
    clean_db() 
    Base.metadata.create_all(bind=engine)
    session = SessionLocal()
    
    print(" Seeding E-Commerce Data (Amazon Style)...")
    
    products = [
        Product(name="iPhone 15", category="Electronics", price=999.0, stock=50),
        Product(name="Nike Air Max", category="Footwear", price=120.0, stock=200),
        Product(name="Coffee Maker", category="Home", price=85.0, stock=30),
    ]
    
    orders = []
    for _ in range(50):
        prod = random.choice(products)
        qty = random.randint(1, 3)
        orders.append(Order(
            product_name=prod.name,
            quantity=qty,
            amount=prod.price * qty,
            order_date=datetime.now() - timedelta(days=random.randint(1, 30))
        ))

    session.add_all(products + orders)
    session.commit()
    print("Done, E-Commerce Data Loaded!")

# SCENARIO 3: HR SYSTEM (Employees)
class Employee(Base):
    __tablename__ = "employees"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    department = Column(String)
    role = Column(String)
    salary = Column(Integer)
    joining_date = Column(Date)

def seed_hr_data():
    clean_db() 
    Base.metadata.create_all(bind=engine)
    session = SessionLocal()
    
    print(" Seeding HR Data (Corporate)...")
    
    emps = [
        Employee(name="lucky Gupta", department="Engineering", role="Senior AI Engineer", salary=95000, joining_date=datetime(2024, 6, 1)),
        Employee(name="Alice Smith", department="Sales", role="Manager", salary=75000, joining_date=datetime(2023, 1, 15)),
        Employee(name="Bob Jones", department="Engineering", role="Junior Dev", salary=60000, joining_date=datetime(2025, 2, 1)),
        Employee(name="Sarah Lee", department="HR", role="Director", salary=90000, joining_date=datetime(2022, 5, 20)),
    ]
    
    session.add_all(emps)
    session.commit()
    print("Done, HR Data Loaded!")

if __name__ == "__main__":
    
    
    #seed_company_data()     #run this to see company data (remove the hastage)
    seed_ecommerce_data()    #run this to see E-Commerce data (remove the hastage)
    #seed_hr_data()           #run this to see HR data (remove the hastage)