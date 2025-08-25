# API Documentation

## API Overview

### Authentication

```
POST /api/auth/signup → Create new user
POST /api/auth/login → Login user
GET /api/auth/profile → Get profile
```

### Booking Flow

```
POST /api/bookings/ → Create booking
GET /api/bookings/ → Get user bookings
DELETE /api/bookings/{booking_id} → Cancel booking
```

### Centers

```
GET /api/centers/cities → Get all cities with centers
GET /api/centers/{city} → Get all centers in a city
```

### Passes

```
GET /api/passes/ → Get all passes
GET /api/passes/{pass_id} → Get pass by ID
```

### Pass Booking

```
POST /api/pass-booking/ → Book a pass
GET /api/pass-booking/ → Get user's pass bookings
```

## API Detailed Documentation

### Authentication Endpoints

#### POST /api/auth/signup

Create a new user account.

**Request Body:**

```json
{
  "name": "string",
  "email": "string",
  "password": "string",
  "age": "integer",
  "gender": "string",
  "height": "decimal",
  "weight": "decimal",
  "goal": "string"
}
```

**Response:**

```json
{
  "id": "integer",
  "message": "User created successfully",
  "token": "jwt_token"
}
```

#### POST /api/auth/login

Authenticate user and return JWT token.

**Request Body:**

```json
{
  "email": "string",
  "password": "string"
}
```

**Response:**

```json
{
  "token": "jwt_token",
  "user": {
    "id": "integer",
    "name": "string",
    "email": "string"
  }
}
```

#### GET /api/auth/profile

Get current user's profile information.

**Headers:**
- `Authorization: Bearer {token}`

**Response:**

```json
{
  "id": "integer",
  "name": "string",
  "email": "string",
  "age": "integer",
  "gender": "string",
  "height": "decimal",
  "weight": "decimal",
  "goal": "string",
  "created_at": "timestamp"
}
```


### Booking Flow Endpoints

#### POST /api/bookings/

Create a new booking.

**Headers:**
- `Authorization: Bearer {token}`

**Request Body:**

```json
{
  "center_id": "integer",
  "date": "string",
  "time_slot": "string"
}
```

**Response:**

```json
{
  "id": "integer",
  "user_id": "integer",
  "center_id": "integer",
  "date": "string",
  "time_slot": "string",
  "status": "confirmed",
  "created_at": "timestamp"
}
```

#### GET /api/bookings/

Get all bookings for the authenticated user.

**Headers:**
- `Authorization: Bearer {token}`

**Response:**

```json
[
  {
    "id": "integer",
    "center_id": "integer",
    "date": "string",
    "time_slot": "string",
    "status": "string",
    "created_at": "timestamp"
  }
]
```

#### DELETE /api/bookings/{booking_id}

Cancel a booking.

**Headers:**
- `Authorization: Bearer {token}`

**Response:**

```json
{
  "message": "Booking cancelled successfully"
}
```


### Centers Endpoints

#### GET /api/centers/cities

Get all cities that have centers.

**Response:**

```json
[
  "Bangalore",
  "Mumbai",
  "Delhi"
]
```

#### GET /api/centers/{city}

Get all centers in a specific city.

**Response:**

```json
[
  {
    "id": 1,
    "name": "Cult.fit Koramangala",
    "address": "123 Main Street, Koramangala",
    "city": "Bangalore"
  },
  {
    "id": 2,
    "name": "Cult.fit Indiranagar",
    "address": "456 Park Avenue, Indiranagar",
    "city": "Bangalore"
  }
]
```

### Passes Endpoints

#### GET /api/passes/

Get all available passes.

**Response:**

```json
[
  {
    "id": 1,
    "name": "Monthly Unlimited",
    "description": "Unlimited access for 30 days",
    "price": 2999,
    "duration_days": 30,
    "class_credits": null
  },
  {
    "id": 2,
    "name": "10 Class Pack",
    "description": "10 classes valid for 60 days",
    "price": 1999,
    "duration_days": 60,
    "class_credits": 10
  }
]
```

#### GET /api/passes/{pass_id}

Get details of a specific pass.

**Response:**

```json
{
  "id": 1,
  "name": "Monthly Unlimited",
  "description": "Unlimited access for 30 days",
  "price": 2999,
  "duration_days": 30,
  "class_credits": null,
  "features": [
    "Unlimited gym access",
    "All group classes included",
    "Personal trainer consultation"
  ]
}
```

### Pass Booking Endpoints

#### POST /api/pass-booking/

Book a pass for the authenticated user.

**Headers:**
- `Authorization: Bearer {token}`

**Request Body:**

```json
{
  "pass_id": 1
}
```

**Response:**

```json
{
  "id": 1,
  "user_id": 123,
  "pass_id": 1,
  "start_date": "2024-01-15",
  "end_date": "2024-02-14",
  "status": "active",
  "remaining_credits": null,
  "created_at": "2024-01-15T10:30:00Z"
}
```

**Error Response (Duplicate Booking):**

```json
{
  "error": "duplicate_booking",
  "message": "You already have an active pass of this type"
}
```

#### GET /api/pass-booking/

Get all pass bookings for the authenticated user.

**Headers:**
- `Authorization: Bearer {token}`

**Response:**

```json
[
  {
    "id": 1,
    "pass_id": 1,
    "pass_name": "Monthly Unlimited",
    "start_date": "2024-01-15",
    "end_date": "2024-02-14",
    "status": "active",
    "remaining_credits": null,
    "created_at": "2024-01-15T10:30:00Z"
  },
  {
    "id": 2,
    "pass_id": 2,
    "pass_name": "10 Class Pack",
    "start_date": "2024-01-01",
    "end_date": "2024-03-01",
    "status": "expired",
    "remaining_credits": 3,
    "created_at": "2024-01-01T09:00:00Z"
  }
]
```
