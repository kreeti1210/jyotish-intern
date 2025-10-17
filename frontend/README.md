# Jotish Astrology Hub - JYOT 🌌🪔

Welcome to **JYOT - Jotish Astrology Hub**, a fully functional astrology web application built with React and TailwindCSS. This project started as a React assignment from **Jotish** and was transformed into a complete astrology platform offering three core services.

---

## 🚀 Features

1. **Birth Chart / Planetary Positions**  
   Enter your birth details (date, time, and location) to generate your personalized planetary positions chart.

2. **Astrologer section**  
   Browse through recommended astrologers(placeholder for future API integration).

3. **Astrology Insights / Daily horoscope**  
   Receive insights about planetary influences and personalized daily horoscope.

---

## 🛠 Technologies Used

- **Frontend:** React, TailwindCSS  
- **State Management:** React Hooks (`useState`, `useEffect`)  
- **API Calls:** Fetch API

---

## 🔗 APIs Used (Free)

- **[Free Astrology API](https://freeastrologyapi.com/)** – For planetary positions and birth chart generation.  
- **[OpenStreetMap Nominatim](https://nominatim.org/)** – For converting user-input locations to latitude & longitude automatically.

> Special thanks to these free APIs for providing reliable data to build this platform.

---

## 🖼 Screenshots

### Birth Chart Form
![Login](./public/login.png)

### Birth Chart Form
![Birth Chart Form](./public/birth_chart_1.png)

### Planetary Positions
![Planetary Positions](./public/birth_chart_2.png)

### Jyot Dashboard
![Dashboard](./public/home1.png)

### Astrologer Section
![Astrologer Section](./public/astrologer_1.png)

![Astrologer Section](./public/astrologer_2.png)

---

## 📂 Project Structure

## frontend/
        ├─ public/ # Static assets (images, favicon, etc.)
        ├─ src/
        │ ├─ components/ # React components
        │ ├─ App.jsx
        │ └─ index.jsx
        ├─ package.json
        └─ vite.config.js
---


---

## 💡 How to Run Locally

1. Clone the repo:

```bash
git clone https://github.com/kreeti1210/jyotish-intern.git
cd jyotish-intern/frontend
``` 
2. Install dependencies:
```bash
npm install
```


3. Add your Free Astrology API key in .env:
```bash
VITE_FREE_ASTRO_KEY=YOUR_API_KEY_HERE
```


4. Start the development server:
```bash
npm run dev
```

### 🌐 Live Demo

Link to deployed Vercel site - [coming soon]!

### 📞 Contact

For feedback or suggestions, you can reach me at:
```
GitHub: kreeti1210
LinkedIn: https://www.linkedin.com/in/kreetisharma-353072195
```

```Made with ❤️ by Kreeti Sharma```