import cors, { CorsOptions } from "cors";

const corsOptions: CorsOptions = {
  origin: "https://online-shop-frontend-eight.vercel.app",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  maxAge: 3600,
};

export const corsMiddleware = cors(corsOptions);
