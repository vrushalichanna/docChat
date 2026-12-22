import cors from "cors";
import express from "express";

const app = express();
const port = 3001;

// The React app runs on a different port, so the browser treats this as
// another origin. CORS allows that page to read this response.
app.use(cors());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
