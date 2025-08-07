# Elite Drive UAE – Luxury Chauffeur Booking Platform

A premium, responsive landing page and full-stack booking system for Elite Drive UAE, built using React (frontend), Node.js + Express (backend), SQLite (database), and SendGrid (email).

Users can explore a luxury fleet, calculate trip estimates, and submit inquiries—while admins manage contacts through a secure dashboard.

---

## Tech Stack

| Layer        | Technology              | Purpose                               |
| ------------ | ----------------------- | ------------------------------------- |
| **Frontend** | React (Vite)            | Modern component-based UI             |
| **Styling**  | Custom CSS              | Lightweight, handcrafted UI styling   |
| **Carousel** | React Slick             | Responsive fleet showcase slider      |
| **Backend**  | Node.js + Express.js    | REST API, routing, and authentication |
| **Database** | SQLite (file-based)     | Lightweight DB for inquiry storage    |
| **Email**    | SendGrid API            | Transactional email notifications     |
| **Storage**  | Cloudinary (CDN)        | Image hosting and delivery            |
| **Auth**     | JWT                     | Secure admin authentication           |


---

##  Features

Responsive, mobile-first UI
Luxury fleet carousel
Booking calculator – live JS-based (distance × rate)
Contact form – real-time validation + feedback
Stores inquiries in SQLite with timestamps
Optional SendGrid integration for email alerts
Admin login + protected dashboard
Dashboard statistics + contact CSV export

---

## Project Structure

elite-drive-uae/
├── backend/
│   ├── controllers/       # Express controllers
│   ├── middleware/        # Auth middleware
│   ├── routes/            # API routes
│   ├── db.js              # SQLite database config
│   ├── server.js          # Express entry point
│   └── .env               # Environment variables
├── frontend/
│   ├── public/            # Static assets (if needed)
│   ├── src/
│   │   ├── components/    # Navbar, Hero, Fleet, etc.
│   │   ├── styles/        # CSS modules
│   │   └── App.jsx        # Main app entry
├── database.db            # SQLite database file
└── README.md              # You're reading it!


---

##  Setup Instructions

### Backend Setup

```bash
cd backend
npm install


PORT=5000
SENDGRID_API_KEY=your_sendgrid_api_key   # Optional
EMAIL_SENDER=verified domain
JWT_SECRET=your_jwt_secret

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

### Component Overview


| Component           | Purpose                                        |
| ------------------- | ---------------------------------------------- |
| `Navbar`            | Sticky nav with smooth links and mobile drawer |
| `Hero`              | Landing CTA with brand feel                    |
| `Services`          | Showcases services offered                     |
| `Fleet`             | Slick slider of luxury vehicles                |
| `BookingCalculator` | Estimates fare (rate × distance)               |
| `ContactForm`       | Validated form, stores in DB, optional email   |
| `Dashboard`         | Admin panel: contacts, stats, export           |
| `Login`             | Secure login with form validation + JWT        |
