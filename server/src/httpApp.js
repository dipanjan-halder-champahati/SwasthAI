import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import { clerkMiddleware } from "@clerk/express";
import authRoutes from "./routes/auth.routes.js";
import prescriptionRoutes from "./routes/prescription.routes.js";
import symptomRoutes from "./routes/symptom.routes.js";
import reminderRoutes from "./routes/reminder.routes.js";
import healthRoutes from "./routes/health.routes.js";
import {
  getClerkConfigError,
  getClerkPublishableKey,
  getClerkSecretKey,
  isClerkServerConfigured,
} from "./utils/clerkConfig.js";

dotenv.config();

const app = express();

const defaultAllowedOrigins = [
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "http://localhost:5173",
  "http://127.0.0.1:5173",
];

function getAllowedOriginPatterns() {
  const configuredOrigins = process.env.CLIENT_URL
    ?.split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  return configuredOrigins?.length ? configuredOrigins : defaultAllowedOrigins;
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function matchesOriginPattern(origin, pattern) {
  if (pattern === "*") {
    return true;
  }

  if (!pattern.includes("*")) {
    return origin === pattern;
  }

  const regex = new RegExp(
    `^${pattern.split("*").map(escapeRegex).join(".*")}$`,
  );

  return regex.test(origin);
}

function isSameOriginRequest(origin, req) {
  try {
    const originUrl = new URL(origin);
    const forwardedProtocol = req.headers["x-forwarded-proto"];
    const requestProtocol =
      typeof forwardedProtocol === "string" && forwardedProtocol
        ? forwardedProtocol.split(",")[0].trim()
        : req.protocol;

    return (
      originUrl.host === req.headers.host &&
      originUrl.protocol === `${requestProtocol}:`
    );
  } catch {
    return false;
  }
}

function isAllowedOrigin(origin, req) {
  if (!origin) {
    return true;
  }

  if (isSameOriginRequest(origin, req)) {
    return true;
  }

  return getAllowedOriginPatterns().some((pattern) =>
    matchesOriginPattern(origin, pattern),
  );
}

app.set("trust proxy", 1);

app.use(helmet());
app.use(
  cors((req, callback) => {
    const origin = req.header("Origin");

    if (isAllowedOrigin(origin, req)) {
      callback(null, {
        origin: true,
        credentials: true,
      });
      return;
    }

    callback(new Error("Origin not allowed by CORS"));
  }),
);
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true, limit: "2mb" }));

if (isClerkServerConfigured()) {
  app.use(
    clerkMiddleware({
      publishableKey: getClerkPublishableKey(),
      secretKey: getClerkSecretKey(),
    }),
  );
} else {
  console.warn(`Clerk middleware disabled: ${getClerkConfigError()}`);
}

app.use("/auth", authRoutes);
app.use("/prescription", prescriptionRoutes);
app.use("/symptoms", symptomRoutes);
app.use("/reminders", reminderRoutes);
app.use("/health", healthRoutes);

app.get("/health-check", (req, res) => {
  res.json({
    status: "ok",
    message: "SwasthAI API is running",
  });
});

app.use((err, req, res, next) => {
  console.error(err.stack);

  if (err.name === "MulterError") {
    return res.status(400).json({
      success: false,
      message:
        err.code === "LIMIT_FILE_SIZE"
          ? "Image is too large. Please upload a file smaller than 10MB."
          : err.message,
    });
  }

  if (
    err.message === "Origin not allowed by CORS"
    || err.message?.includes("Only image files")
  ) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  res.status(500).json({
    success: false,
    message: "Something went wrong!",
    error: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
});

app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

export default app;
