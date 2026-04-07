# DigiStar Tech Solutions

A simple e-commerce web application built with React as part of the McTaba Labs Week 8 project.

## Built With

- React
- React Router
- CSS (Flexbox + Grid)
- Vite

## Features

- Browse a product catalogue
- Add products to cart
- Quantity increases automatically when the same product is added twice
- Cart total calculated using `reduce()`
- Empty cart state message
- Responsive layout
- Fixed navigation bar with routing between pages

## Pages

| Page | Route | Description |
|---|---|---|
| Home | `/` | Landing page with a call to action |
| Products | `/products` | Product grid with Add to Cart |
| Cart | `/cart` | Cart items, quantities and total |

## Components

- `Navbar` — fixed navigation with links to all pages
- `ProductCard` — displays a single product with image, name, price and Add to Cart button
- `CartItem` — displays a single cart item

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   └── ProductCard.jsx   
├── pages/
│   ├── Home.jsx
│   ├── Products.jsx
│   └── Cart.jsx
├── data/
│   └── products.js
├── styles/
│   ├── ....
├── App.jsx
└── main.jsx
```

## React Concepts Used

- Functional components
- Props and parent-to-child data flow
- `useState` for cart management
- `useNavigate` for programmatic navigation
- Conditional rendering
- Array methods — `map()`, `find()`, `reduce()`

## Getting Started

```bash
npm install
npm run dev
```

## Live Demo

[GitHub Repository](https://github.com/bennah995/DIGISTAR-TTECH-SOLUTIONS/tree/main/DIGISTAR-TECH)
