# Architecture

## Tech Stack

**Backend:**
- **FastAPI** - Modern Python web framework for building APIs
- **PostgreSQL** - Primary database for data persistence
- **SQLAlchemy** - ORM for database operations
- **Alembic** - Database migration management

**Frontend:**
- **React** - Component-based UI library
- **TailwindCSS** - Utility-first CSS framework

**Architecture Pattern:**
- REST API + Database architecture
- Frontend consumes backend APIs
- Stateless API design with JWT authentication

## Database Schema

### Users Table
Stores registered user information and profile data.

| Column     | Data Type    | Constraints              | Description              |
|------------|--------------|--------------------------|-------------------------|
| id         | INTEGER      | PRIMARY KEY, INDEX       | Unique user identifier   |
| name       | VARCHAR(100) | NOT NULL                 | User's full name         |
| email      | VARCHAR(255) | UNIQUE, NOT NULL, INDEX  | User's email address     |
| password   | VARCHAR(255) | NOT NULL                 | Hashed password          |
| age        | INTEGER      | NULLABLE                 | User's age               |
| gender     | VARCHAR(10)  | NULLABLE                 | User's gender            |
| height     | DECIMAL(5,2) | NULLABLE                 | Height in cm             |
| weight     | DECIMAL(5,2) | NULLABLE                 | Weight in kg             |
| goal       | VARCHAR(100) | NULLABLE                 | Fitness goal             |

### Centers Table
Stores fitness center locations and details.

| Column     | Data Type     | Constraints              | Description              |
|------------|---------------|--------------------------|-------------------------|
| id         | SERIAL        | PRIMARY KEY              | Unique center identifier |
| name       | VARCHAR(100)  | NOT NULL                 | Center name              |
| address    | TEXT          | NOT NULL                 | Full address             |
| city       | VARCHAR(50)   | NOT NULL                 | City name                |
| latitude   | DECIMAL(10,8) | -                        | GPS latitude             |
| longitude  | DECIMAL(11,8) | -                        | GPS longitude            |
| contact    | VARCHAR(20)   | -                        | Contact number           |
| created_at | TIMESTAMP     | DEFAULT CURRENT_TIMESTAMP| Record creation time     |

### Bookings Table
Stores user bookings for fitness center time slots.

| Column     | Data Type   | Constraints                               | Description                |
|------------|-------------|-------------------------------------------|----------------------------|
| id         | INTEGER     | PRIMARY KEY, INDEX                        | Unique booking identifier  |
| user_id    | INTEGER     | FOREIGN KEY → users(id), CASCADE DELETE  | User who booked            |
| center_id  | INTEGER     | FOREIGN KEY → centers(id), CASCADE DELETE| Booked center              |
| day        | VARCHAR(20) | NOT NULL                                  | Day of week (e.g. Monday)  |
| time       | VARCHAR(20) | NOT NULL                                  | Time slot (e.g. 6:00 PM)   |
| status     | VARCHAR(20) | DEFAULT 'confirmed'                       | confirmed, cancelled       |
| created_at | TIMESTAMP   | DEFAULT CURRENT_TIMESTAMP                 | Booking creation time      |
| -          | -           | UNIQUE(user_id, center_id, day, time)     | Prevent duplicate bookings |

### Passes Table
Stores available fitness passes with different pricing tiers.

| Column          | Data Type     | Constraints              | Description                    |
|-----------------|---------------|--------------------------|--------------------------------|
| id              | INTEGER       | PRIMARY KEY, INDEX       | Unique pass identifier         |
| name            | VARCHAR(100)  | NOT NULL                 | Pass name                      |
| description     | TEXT          | NOT NULL                 | Pass description               |
| features        | JSON          | NULLABLE                 | Pass features list             |
| price_24_month  | DECIMAL(10,2) | NULLABLE                 | 24-month plan price            |
| price_12_month  | DECIMAL(10,2) | NULLABLE                 | 12-month plan price            |
| price_6_month   | DECIMAL(10,2) | NULLABLE                 | 6-month plan price             |
| price_3_month   | DECIMAL(10,2) | NULLABLE                 | 3-month plan price             |
| price_1_month   | DECIMAL(10,2) | NULLABLE                 | 1-month plan price             |
| created_at      | TIMESTAMP     | DEFAULT CURRENT_TIMESTAMP| Record creation time           |
| updated_at      | TIMESTAMP     | DEFAULT CURRENT_TIMESTAMP| Record update time             |

### Pass Bookings Table
Stores user purchases of fitness passes.

| Column        | Data Type     | Constraints                      | Description                    |
|---------------|---------------|----------------------------------|--------------------------------|
| id            | INTEGER       | PRIMARY KEY, INDEX               | Unique pass booking identifier |
| user_id       | INTEGER       | FOREIGN KEY → users(id)          | User who bought the pass       |
| pass_id       | INTEGER       | FOREIGN KEY → passes(id)         | Purchased pass                 |
| city          | VARCHAR(100)  | NOT NULL                         | City where pass is valid       |
| start_date    | VARCHAR       | NOT NULL                         | Pass validity start date       |
| amount        | DECIMAL(10,2) | NOT NULL                         | Amount paid                    |
| selected_plan | VARCHAR(50)   | NOT NULL                         | Selected plan duration         |
| created_at    | TIMESTAMP     | DEFAULT CURRENT_TIMESTAMP        | Purchase time                  |
| updated_at    | TIMESTAMP     | DEFAULT CURRENT_TIMESTAMP        | Record update time             |

### Blogs Table
Stores fitness and wellness blog content.

| Column     | Data Type    | Constraints              | Description            |
|------------|--------------|--------------------------|------------------------|
| id         | SERIAL       | PRIMARY KEY              | Unique blog identifier |
| title      | VARCHAR(200) | NOT NULL                 | Blog post title        |
| content    | TEXT         | NOT NULL                 | Blog post content      |
| author_id  | INTEGER      | FOREIGN KEY → users(id)  | Blog author            |
| created_at | TIMESTAMP    | DEFAULT CURRENT_TIMESTAMP| Post creation time     |



**Relationships:**
- **Users → Bookings**: One user can have many bookings (1:M)
- **Centers → Bookings**: One center can have many bookings (1:M)
- **Users → Pass Bookings**: One user can have many pass bookings (1:M)
- **Passes → Pass Bookings**: One pass can have many bookings (1:M)
- **Users → Blogs**: One user can author many blogs (1:M)

## Security Considerations

### Authentication & Authorization
- JWT tokens for stateless authentication
- Password hashing using bcrypt
- Protected routes requiring valid JWT
- Admin-only endpoints for content management

### Data Validation
- Input validation on all API endpoints
- SQL injection prevention through ORM
- XSS protection with proper data sanitization

### Database Security
- Foreign key constraints for data integrity
- Unique constraints to prevent duplicates
- Cascade deletes for related records

