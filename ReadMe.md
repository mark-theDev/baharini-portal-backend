# Baharini Gardens Portal - Backend

An automated billing and user management system for Baharini Gardens.

## 🚀 Features
- **Layered Architecture:** Clear separation between Routes, Controllers, and Services.
- **PostgreSQL Integration:** Robust data management using `pg-pool`.
- **Structured Logging:** Industry-standard error and activity tracking with Winston.

## 🛠️ Tech Stack
- **Node.js / Express**
- **PostgreSQL**
- **Winston** (Logging)
- **Dotenv** (Environment Management)

## 🗄️ Database Schema

The system uses a relational structure designed for scalability and role-based access control.

### Users Table
| Column | Type | Description |
| :--- | :--- | :--- |
| `id` | SERIAL (PK) | Unique identifier |
| `first_name` | VARCHAR(50) | User's first name |
| `last_name` | VARCHAR(50) | User's last name |
| `email` | VARCHAR(100) | Unique email (Indexed) |
| `phone_number`| VARCHAR(15) | Contact info |
| `role_id` | INTEGER (FK) | References `roles.id` |
| `created_at` | TIMESTAMP | Auto-generated on insert |

> **Note:** The `full_name` is currently handled via a generated column or application logic for consistent UI display.

## 🚦 Getting Started
1. Clone the repo.
2. Run `npm install`.
3. Configure your `.env` based on the provided template.
4. Run `npm run devStart`.