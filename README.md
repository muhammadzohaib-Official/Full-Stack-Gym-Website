# 💪 FitZone Gym Management App

A full-stack gym management web application built with:
- **Frontend**: React.js + React Router + Axios
- **Backend**: Node.js + Express.js (MVC pattern)
- **Database**: MySQL
- **Auth**: JWT + bcrypt (encrypted passwords)

---

## 📁 Project Structure

```
gym-app/
├── backend/                  # Express.js MVC API
│   ├── config/
│   │   ├── db.js             # MySQL connection pool
│   │   └── init.sql          # Database setup SQL
│   ├── controllers/          # Business logic (MVC - Controller)
│   │   ├── authController.js
│   │   └── contactController.js
│   ├── middleware/
│   │   └── auth.js           # JWT protect middleware
│   ├── models/               # Database queries (MVC - Model)
│   │   ├── User.js
│   │   └── Contact.js
│   ├── routes/               # Route definitions (MVC - View routing)
│   │   ├── authRoutes.js
│   │   └── contactRoutes.js
│   ├── .env.example          # Environment variables template
│   ├── package.json
│   └── server.js             # Express entry point
│
└── frontend/                 # React.js app
    ├── public/
    │   └── index.html
    └── src/
        ├── api.js            # Axios API service
        ├── App.js            # Main router
        ├── index.js
        ├── components/
        │   ├── AuthContext.js  # Global auth state
        │   ├── Navbar.js
        │   └── Footer.js
        ├── pages/
        │   ├── Home.js
        │   ├── About.js
        │   ├── Services.js
        │   ├── Pricing.js
        │   ├── Contact.js
        │   ├── Login.js
        │   └── Register.js
        └── styles/
            └── global.css    # All CSS (separate file)
```

---

## 🚀 Setup Instructions

### 1. MySQL Database Setup

Make sure MySQL is installed and running. Then:

```sql
-- In MySQL shell or MySQL Workbench:
SOURCE /path/to/gym-app/backend/config/init.sql;
```

Or manually run the SQL in `backend/config/init.sql`.

---

### 2. Backend Setup

```bash
cd gym-app/backend

# Copy environment variables
cp .env.example .env

# Edit .env with your MySQL credentials:
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=your_password
# DB_NAME=gym_db
# JWT_SECRET=your_secret_key_here

# Install dependencies
npm install

# Start server (development)
npm run dev

# Start server (production)
npm start
```

Backend runs at: `http://localhost:5000`

---

### 3. Frontend Setup

```bash
cd gym-app/frontend

# Install dependencies
npm install

# Start development server
npm start
```

Frontend runs at: `http://localhost:3000`

---

## 🔗 API Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/register` | Public | Register new user |
| POST | `/api/auth/login` | Public | Login user |
| GET | `/api/auth/me` | Private (JWT) | Get logged-in user |
| PUT | `/api/auth/update` | Private (JWT) | Update profile |
| POST | `/api/contact` | Public | Submit contact form |
| GET | `/api/health` | Public | API health check |

---

## 🔐 Security Features

- **Passwords** are hashed with **bcrypt** (12 salt rounds) — never stored in plain text
- **JWT tokens** expire in 7 days
- **CORS** configured to only accept requests from the React frontend
- Input validation on all endpoints
- SQL injection protection via parameterized queries (mysql2)

---

## 🎨 Frontend Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero, highlights, testimonials, CTA |
| About | `/about` | Mission, values, team |
| Services | `/services` | 6 service cards with images |
| Pricing | `/pricing` | 3 plans, comparison table, FAQs |
| Contact | `/contact` | Contact form + info |
| Login | `/login` | JWT login form |
| Register | `/register` | Registration with plan selection |

---

## 💡 Tech Stack Details

- **React Router v6** — client-side routing
- **Axios** — HTTP client with JWT interceptor
- **React Context** — global auth state management
- **bcryptjs** — password encryption
- **jsonwebtoken** — JWT generation & verification
- **mysql2** — MySQL driver with promise support
- **dotenv** — environment variable management
- **cors** — Cross-Origin Resource Sharing

---

## 📞 Support

Having issues? Check:
1. MySQL is running and credentials in `.env` are correct
2. Both backend (port 5000) and frontend (port 3000) are running
3. The database was initialized with `init.sql`
