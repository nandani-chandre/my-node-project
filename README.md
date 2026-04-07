# ⚡ ElectroZone - Electronics E-Commerce Website

A full-stack electronics e-commerce website built with HTML/CSS/JS (frontend) and Node.js + Express (backend).

## 🚀 Features
- 🛍️ Browse 12+ electronics products (Phones, Laptops, Audio, TVs, Tablets, Cameras, Wearables)
- 🔍 Search & filter by category, sort by price/rating
- 🛒 Add to Cart (session-based, no login needed)
- 🔐 Login / Register (with password hashing via bcryptjs)
- 📦 Place Orders (login required)
- 📋 View My Orders history
- 💳 Multiple payment method selection
- 📱 Responsive design

## 📁 Project Structure
```
electrozone/
├── server.js          ← Main Express server
├── package.json
├── data/
│   └── store.js       ← In-memory data (users, products, orders)
├── routes/
│   ├── auth.js        ← Login / Register / Logout
│   ├── products.js    ← Product listing & detail
│   ├── cart.js        ← Cart CRUD operations
│   └── orders.js      ← Place & view orders
└── public/
    ├── index.html     ← Homepage
    ├── product.html   ← Product detail
    ├── cart.html      ← Shopping cart
    ├── login.html     ← Login page
    ├── register.html  ← Register page
    ├── checkout.html  ← Checkout page
    ├── orders.html    ← My orders
    ├── css/
    │   └── style.css
    └── js/
        └── main.js
```

## ⚙️ Setup & Run (CMD / Terminal)

### Step 1: Install Node.js
Download from https://nodejs.org (LTS version)

### Step 2: Open CMD in project folder
```cmd
cd electrozone
```

### Step 3: Install dependencies
```cmd
npm install
```

### Step 4: Start the server
```cmd
npm start
```

### Step 5: Open in browser
```
http://localhost:3000
```

## 🔧 VS Code Setup
1. Open VS Code
2. File → Open Folder → select `electrozone`
3. Open terminal: `Ctrl + backtick`
4. Run: `npm install` then `npm start`
5. Visit http://localhost:3000

## 📝 Notes
- Data is stored in-memory (resets on server restart)
- No database needed - works out of the box
- For dev with auto-reload: `npm run dev` (requires nodemon)
