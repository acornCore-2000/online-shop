import cors, { CorsOptions } from "cors";

const corsOptions: CorsOptions = {
  origin: "https://online-shop-cvu2jqg58-anapplebeing-5578.vercel.app",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  maxAge: 3600,
};

export const corsMiddleware = cors(corsOptions);
