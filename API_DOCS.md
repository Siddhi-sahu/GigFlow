# API Documentation

Base URL: `http://localhost:8000/api`

All protected endpoints require:

```http
Authorization: Bearer <jwt_token>
```

## Response Format

Success responses:

```json
{
  "success": true,
  "data": {}
}
```

Error responses:

```json
{
  "success": false,
  "message": "Validation failed"
}
```

## Auth

### Register

`POST /auth/register`

Body:

```json
{
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "password123",
  "role": "admin"
}
```

`role` can be `admin` or `sales`. If omitted, it defaults to `sales`.

### Login

`POST /auth/login`

Body:

```json
{
  "email": "admin@example.com",
  "password": "password123"
}
```

### Current User

`GET /auth/me`

Protected.

## Leads

Lead status values: `New`, `Contacted`, `Qualified`, `Lost`

Lead source values: `Website`, `Instagram`, `Referral`

### List Leads

`GET /leads`

Protected.

Query parameters:

| Name | Example | Notes |
| --- | --- | --- |
| `status` | `Qualified` | Optional |
| `source` | `Instagram` | Optional |
| `search` | `Rahul` | Searches name and email |
| `sort` | `latest` | `latest` or `oldest` |
| `page` | `1` | Positive integer |
| `limit` | `10` | Maximum 10 |

Response includes pagination metadata:

```json
{
  "success": true,
  "data": [],
  "pagination": {
    "total": 0,
    "page": 1,
    "limit": 10,
    "totalPages": 0
  }
}
```

### Get Single Lead

`GET /leads/:id`

Protected.

### Create Lead

`POST /leads`

Protected.

Body:

```json
{
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "status": "Qualified",
  "source": "Instagram"
}
```

### Update Lead

`PUT /leads/:id`

Protected. Sales users can update only their own leads.

Body:

```json
{
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "status": "Contacted",
  "source": "Referral"
}
```

### Delete Lead

`DELETE /leads/:id`

Protected. Admins can delete any lead. Sales users can delete only their own leads.

### Export CSV

`GET /leads/export`

Protected. Supports the same `status`, `source`, `search`, and `sort` query parameters as list leads.

Returns a `text/csv` file named `leads.csv`.

## Health Check

`GET /health`

```json
{
  "success": true,
  "message": "API is running"
}
```
