const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Temporary in-memory storage
let resumes = [];
let messages = [];

// Route: Submit resume
app.post("/resume", (req, res) => {
  const { name, fileName } = req.body;
  resumes.push({ name, fileName });
  res.json({ message: "Resume submitted successfully!" });
});

// Route: Get all resumes
app.get("/resumes", (req, res) => {
  res.json(resumes);
});

// Route: Send chat message
app.post("/chat", (req, res) => {
  const { user, text } = req.body;
  messages.push({ user, text });
  res.json({ message: "Message sent!" });
});

// Route: Get chat messages
app.get("/chat", (req, res) => {
  res.json(messages);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});