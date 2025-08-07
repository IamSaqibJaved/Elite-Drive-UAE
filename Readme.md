# Elite Drive UAE – Luxury Chauffeur Booking Platform

A premium, responsive landing page and full-stack booking system for Elite Drive UAE, built using React (frontend), Node.js + Express (backend), SQLite (database), and SendGrid (email).

---

## Tech Stack

| Layer     | Technology            |
|-----------|------------------------|
| Frontend  | React (Vite)           |
| Styling   | Custom CSS             |
| Carousel  | React Slick            |
| Backend   | Node.js, Express.js    |
| Database  | SQLite (local file DB) |
| Email     | SendGrid API (optional) |

---

##  Features

- Responsive mobile-first design
- Luxury fleet showcase slider
- Booking calculator (distance × rate)
- Contact form with validation
- Stores inquiries in SQLite DB
- Optional email notifications via SendGrid
- Secure with client + server validation

---

## Project Structure

├── backend/
│ ├── controllers/
│ ├── routes/
│ ├── db.js
│ ├── server.js
│ └── .env
├── frontend/
│ ├── public/
│ ├── src/components/
│ ├── src/styles/
│ └── App.jsx
├── database.db
└── README.md



---

##  Setup Instructions

### Backend Setup

```bash
cd backend
npm install


PORT=5000
SENDGRID_API_KEY=your_sendgrid_api_key   # Optional
EMAIL_SENDER=verified domain

# Sendgrid API needs to be setup in order to use it, my free trial has expired which is typically of two motnths but we can use it once verified


## Run Backend
```bash
npm run dev


### Frontend Setup

```bash

cd frontend
npm install

## Run Frontend

```bash
npm run dev
