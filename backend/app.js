import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/message", (req, res) => {
  res.json({
    message: "Hello from the backend!",
  });
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
  });
});

app.get("/api/version", (req, res) => {
  res.json({
    version: process.env.APP_VERSION || "development",
  });
});

export default app;