# Pizza & Pasta POS App

Full-stack POS web application for managing menu items and live orders in a pizza and pasta restaurant.

## Tech Stack
- **Frontend:** React + Vite + CSS
- **Backend:** Spring Boot (Java 17)
- **Database:** MongoDB

## Features
- Item creation page for pizza/pasta menu items.
- Per-item customization options (e.g., toppings).
- Order creation form with:
  - one or more items
  - customizations per item
  - chef instruction comments
  - customer phone number
  - waiter ID
  - order type (parcel/dine-in)
- Orders dashboard that shows:
  - order taken time
  - date
  - phone number
  - waiter ID
  - comments
  - order items and customizations
  - status
- Chef action button to mark order as **Order Ready**.

## Run Backend
```bash
cd backend
mvn spring-boot:run
```

### Backend environment
- `MONGODB_URI` (optional): defaults to `mongodb://localhost:27017/posdb`

## Run Frontend
```bash
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`
Backend API URL: `http://localhost:8080/api`
