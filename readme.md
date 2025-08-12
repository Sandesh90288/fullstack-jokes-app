

```markdown
# 🚀 Fullstack Setup — Node.js Backend + React Frontend + Proxy + Axios

This project demonstrates how to set up a **Node.js + Express backend** and a **React + Vite frontend** running on **separate servers**, connected via a proxy.

---

## 📂 Project Structure
```

project-root/
│
├── backend/
│   ├── server.js
│   └── package.json
│
└── frontend/
├── src/App.jsx
├── vite.config.js
└── package.json

````

---

## 1️⃣ Backend Setup

**Navigate to backend folder:**
```bash
mkdir backend
cd backend
npm init -y
npm install express cors
````

**Add `"type": "module"` to `package.json`:**

```json
{
  "type": "module"
}
```

**Create `server.js`:**

```js
import express from "express";

const app = express();

app.get("/api/joke", (req, res) => {
  const jokes = [
    { id: 1, setup: "Why don't skeletons fight?", punchline: "They don't have the guts." },
    { id: 2, setup: "What do you call cheese that isn't yours?", punchline: "Nacho cheese." },
    { id: 3, setup: "Why did the bicycle fall over?", punchline: "It was two-tired." },
    { id: 4, setup: "Why did the math book look sad?", punchline: "Too many problems." },
    { id: 5, setup: "What do you call fake spaghetti?", punchline: "An impasta." },
    { id: 6, setup: "Why can’t your nose be 12 inches long?", punchline: "Because it would be a foot." }
  ];
  res.json(jokes);
});

const port = 3000;
app.listen(port, () => console.log(`Backend running at http://localhost:${port}`));
```

**Start backend:**

```bash
node server.js
```

Backend runs at **[http://localhost:3000](http://localhost:3000)**

---

## 2️⃣ Frontend Setup

**Navigate to frontend folder:**

```bash
npm create vite@latest frontend
cd frontend
npm install
npm install axios
```

**Configure proxy in `vite.config.js`:**

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  server: {
    proxy: {
      '/api': 'http://localhost:3000'
    }
  },
  plugins: [react()],
});
```

**Edit `src/App.jsx`:**

```jsx
import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [jokes, setJokes] = useState([]);

  useEffect(() => {
    axios.get("/api/joke")
      .then(res => setJokes(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <>
      <h1>Learn With Fire</h1>
      <p>JOKES: {jokes.length}</p>
      {jokes.map(joke => (
        <div key={joke.id}>
          <h3>{joke.setup}</h3>
          <p>{joke.punchline}</p>
        </div>
      ))}
    </>
  );
}

export default App;
```

**Start frontend:**

```bash
npm run dev
```

Frontend runs at **[http://localhost:5173](http://localhost:5173)**

---

## 3️⃣ The Problems Faced & How They Were Solved

### Problem 1 — `jokes.map is not a function`

* **Cause:** The backend was returning HTML (default Vite index.html) instead of JSON.
* **Why:** The frontend request went to its own server (`localhost:5173/api/joke`) without a proxy, so Vite returned its HTML page.
* **Solution:** Add a **proxy** in `vite.config.js` so `/api` requests get forwarded to the backend (`localhost:3000`).

---

### Problem 2 — CORS Policy Blocking Requests

* **What is CORS?**
  CORS (**Cross-Origin Resource Sharing**) is a browser security feature that blocks requests to a different domain/port unless the server explicitly allows them.

* **Why it happened here:**
  Frontend was running at `localhost:5173`, backend at `localhost:3000`. These are different origins, so without configuration, browsers block the request.

* **How we solved it:**
  Two options:

  1. **Use Express CORS middleware**

     ```js
     import cors from "cors";
     app.use(cors());
     ```

     This sends proper `Access-Control-Allow-Origin` headers.
  2. **Use Vite Proxy (our choice here)**
     This makes the browser think the request is coming from the same origin (`localhost:5173`), so no CORS problem occurs.

---

## 4️⃣ (Optional) Run Both Servers Together

Install `concurrently`:

```bash
npm install concurrently --save-dev
```

Add to `package.json` in project root:

```json
"scripts": {
  "dev": "concurrently \"npm run server --prefix backend\" \"npm run dev --prefix frontend\""
}
```

Run both with:

```bash
npm run dev
```

---

## 5️⃣ How It Works — Diagram

```
Browser (http://localhost:5173) 
   |
   |----> Request to /api/joke
   |
Vite Proxy (configured in vite.config.js)
   |
   |----> Forwards to http://localhost:3000/api/joke
   |
Backend (Express) sends JSON
   |
Response goes back through proxy → Browser
```

---

✅ **Now you have**:

* Separate **frontend** & **backend**
* Working **proxy** to avoid CORS issues
* Data fetching with **Axios**
* Easy setup for **development**

