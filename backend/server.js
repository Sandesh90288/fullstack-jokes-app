// server.js
import express from "express";

const app = express();

// Root route
app.get("/", (req, res) => {
  res.send("Server is ready");
});

// Jokes API
app.get("/api/joke", (req, res) => {
  const jokes = [
    {
      id: 1,
      setup: "Why don't skeletons fight each other?",
      punchline: "They don't have the guts."
    },
    {
      id: 2,
      setup: "What do you call cheese that isn't yours?",
      punchline: "Nacho cheese."
    },
    {
      id: 3,
      setup: "Why did the bicycle fall over?",
      punchline: "It was two-tired."
    },
    {
      id: 4,
      setup: "Why did the math book look sad?",
      punchline: "Because it had too many problems."
    },
    {
      id: 5,
      setup: "What do you call fake spaghetti?",
      punchline: "An impasta."
    },
    {
      id: 6,
      setup: "Why can’t your nose be 12 inches long?",
      punchline: "Because then it would be a foot."
    }
  ];
  res.json(jokes); // Make sure to send as JSON
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
