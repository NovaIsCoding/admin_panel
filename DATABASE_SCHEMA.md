# Database Schema Documentation

## Overview

This document outlines the complete database schema for the Admin Panel Ride Sharing System.

## Tables

### 1. drivers

Stores information about all registered drivers in the system.

**Columns:**
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | SERIAL | PRIMARY KEY | Unique driver identifier |
| full_name | VARCHAR(255) | NOT NULL | Driver's full name |
| email | VARCHAR(255) | UNIQUE, NOT NULL | Driver's email address |
| phone_no | VARCHAR(20) | NOT NULL | Driver's phone number |
| vehicle_no | VARCHAR(50) | NOT NULL | Vehicle registration number |
| license_no | VARCHAR(50) | UNIQUE, NOT NULL | Driver's license number |
| id_no | VARCHAR(50) | UNIQUE, NOT NULL | National ID or passport number |
| bank_account_no | VARCHAR(50) | NOT NULL | Bank account for payments |
| status | VARCHAR(20) | DEFAULT 'active' | Driver status (active/inactive) |
| created_at | TIMESTAMP | DEFAULT NOW() | Record creation timestamp |
| updated_at | TIMESTAMP | AUTO UPDATE | Last update timestamp |

**Indexes:**

- `idx_driver_email` on email
- `idx_driver_status` on status
- `idx_driver_license` on license_no

---

### 2. passengers

Stores passenger/user information.

**Columns:**
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | SERIAL | PRIMARY KEY | Unique passenger identifier |
| name | VARCHAR(255) | NOT NULL | Passenger's full name |
| phone_no | VARCHAR(20) | NOT NULL | Passenger's phone number |
| email | VARCHAR(255) | UNIQUE, NOT NULL | Passenger's email address |
| address | TEXT | NOT NULL | Passenger's physical address |
| gender | VARCHAR(20) | CHECK constraint | Gender (Male/Female/Other) |
| created_at | TIMESTAMP | DEFAULT NOW() | Record creation timestamp |
| updated_at | TIMESTAMP | AUTO UPDATE | Last update timestamp |

**Indexes:**

- `idx_passenger_email` on email
- `idx_passenger_phone` on phone_no

---

### 3. map_config

Configuration for map API and related settings.

**Columns:**
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | SERIAL | PRIMARY KEY | Unique config identifier |
| api_key | VARCHAR(255) | NOT NULL | Map API security key |
| routing_enabled | BOOLEAN | DEFAULT true | Enable routing feature |
| geocoding_enabled | BOOLEAN | DEFAULT true | Enable geocoding feature |
| traffic_enabled | BOOLEAN | DEFAULT false | Enable traffic feature |
| places_enabled | BOOLEAN | DEFAULT true | Enable places feature |
| directions_enabled | BOOLEAN | DEFAULT true | Enable directions feature |
| monthly_cost | DECIMAL(10,2) | DEFAULT 0.00 | Monthly API cost |
| api_calls_count | INTEGER | DEFAULT 0 | Current month API calls |
| api_calls_limit | INTEGER | DEFAULT 100000 | Monthly API call limit |
| updated_at | TIMESTAMP | AUTO UPDATE | Last update timestamp |

---

### 4. trips (Optional)

Records all trip information for tracking and analytics.

**Columns:**
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | SERIAL | PRIMARY KEY | Unique trip identifier |
| driver_id | INTEGER | FOREIGN KEY | Reference to drivers table |
| passenger_id | INTEGER | FOREIGN KEY | Reference to passengers table |
| pickup_location | POINT | NOT NULL | GPS coordinates of pickup |
| dropoff_location | POINT | NOT NULL | GPS coordinates of dropoff |
| pickup_address | TEXT | | Formatted pickup address |
| dropoff_address | TEXT | | Formatted dropoff address |
| distance | DECIMAL(10,2) | | Trip distance in km |
| duration | INTEGER | | Trip duration in minutes |
| fare | DECIMAL(10,2) | | Trip fare amount |
| status | VARCHAR(20) | DEFAULT 'pending' | Trip status |
| started_at | TIMESTAMP | | Trip start time |
| completed_at | TIMESTAMP | | Trip completion time |
| created_at | TIMESTAMP | DEFAULT NOW() | Record creation timestamp |

**Status Values:**

- pending
- active
- completed
- cancelled

**Indexes:**

- `idx_trip_driver` on driver_id
- `idx_trip_passenger` on passenger_id
- `idx_trip_status` on status
- `idx_trip_created` on created_at

**Foreign Keys:**

- driver_id → drivers(id) ON DELETE CASCADE
- passenger_id → passengers(id) ON DELETE CASCADE

---

## Relationships

```
drivers (1) ←→ (many) trips
passengers (1) ←→ (many) trips
```

---

## Sample Data

### Drivers Sample

```sql
INSERT INTO drivers (full_name, email, phone_no, vehicle_no, license_no, id_no, bank_account_no, status)
VALUES
  ('John Doe', 'john.doe@example.com', '+1234567890', 'ABC-1234', 'DL-123456', 'ID-789012', '1234567890', 'active'),
  ('Jane Smith', 'jane.smith@example.com', '+1234567891', 'XYZ-5678', 'DL-654321', 'ID-345678', '0987654321', 'active');
```

### Passengers Sample

```sql
INSERT INTO passengers (name, phone_no, email, address, gender)
VALUES
  ('Alice Johnson', '+1234567890', 'alice.j@example.com', '123 Main St, New York, NY 10001', 'Female'),
  ('Bob Williams', '+1234567891', 'bob.w@example.com', '456 Oak Ave, Los Angeles, CA 90001', 'Male');
```

### Map Config Sample

```sql
INSERT INTO map_config (api_key, routing_enabled, geocoding_enabled, traffic_enabled, places_enabled, directions_enabled)
VALUES ('your_api_key_here', true, true, false, true, true);
```

---

## Database Setup Scripts

### PostgreSQL

```sql
-- Create database
CREATE DATABASE ride_sharing_db;

-- Connect to database
\c ride_sharing_db;

-- Create tables
\i schema.sql

-- Insert sample data (optional)
\i sample_data.sql
```

### MySQL

```sql
-- Create database
CREATE DATABASE ride_sharing_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Use database
USE ride_sharing_db;

-- Create tables
SOURCE schema.sql;

-- Insert sample data (optional)
SOURCE sample_data.sql;
```

---

## Backup & Restore

### PostgreSQL Backup

```bash
pg_dump ride_sharing_db > backup.sql
```

### PostgreSQL Restore

```bash
psql ride_sharing_db < backup.sql
```

### MySQL Backup

```bash
mysqldump -u username -p ride_sharing_db > backup.sql
```

### MySQL Restore

```bash
mysql -u username -p ride_sharing_db < backup.sql
```

---

## Performance Optimization

1. **Indexes**: Already defined for frequently queried columns
2. **Partitioning**: Consider partitioning `trips` table by date for large datasets
3. **Caching**: Use Redis for frequently accessed data
4. **Connection Pooling**: Implement connection pooling in your application

---

## Security Best Practices

1. **Encryption**: Encrypt sensitive data (bank_account_no, api_key)
2. **Access Control**: Use role-based access control (RBAC)
3. **Audit Logs**: Create an audit table for tracking changes
4. **Backup**: Regular automated backups
5. **SQL Injection**: Use parameterized queries

---

## Migration Strategy

Use a migration tool like:

- **Flyway** (Java)
- **Alembic** (Python)
- **Sequelize** (Node.js)
- **Active Record Migrations** (Ruby on Rails)

Example migration file naming:

```
V1__create_drivers_table.sql
V2__create_passengers_table.sql
V3__create_map_config_table.sql
V4__create_trips_table.sql
V5__add_indexes.sql
```

---

## Monitoring

Monitor these metrics:

- Query execution time
- Connection pool usage
- Table sizes
- Index usage
- Slow query logs

---

Last Updated: January 6, 2026
