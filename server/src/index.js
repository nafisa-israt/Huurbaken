require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
const mongoose = require("mongoose");
const leadsRouter = require("./routes/leads");

const app = express();
app.set("trust proxy", 1); // needed behind Render's proxy for correct rate limiting

const allowedOrigins = (process.env.CLIENT_ORIGINS || "http://localhost:3000")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

app.use(helmet());
app.use(
  cors({
    origin(origin, cb) {
      if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
      return cb(new Error("Not allowed by CORS"));
    },
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type", "x-admin-key"],
  })
);
app.use(express.json({ limit: "10kb" }));
app.use(morgan("tiny"));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Too many requests, please try again later." },
});

app.get("/", (req, res) => res.json({ name: "Huurbaken API", ok: true }));
app.get("/api/health", (req, res) =>
  res.json({ ok: true, db: mongoose.connection.readyState === 1, time: new Date().toISOString() })
);
app.use("/api/leads", limiter, leadsRouter);

app.use((req, res) => res.status(404).json({ success: false, message: "Not found" }));

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err.message);
  const status = err.message === "Not allowed by CORS" ? 403 : err.status || 500;
  res.status(status).json({ success: false, message: "Request failed" });
});

const PORT = process.env.PORT || 5000;

async function start() {
  if (!process.env.MONGODB_URI) {
    console.error("Missing MONGODB_URI in environment");
    process.exit(1);
  }
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`API running on port ${PORT}`));
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  }
}

start();