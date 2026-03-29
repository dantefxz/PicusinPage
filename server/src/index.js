import dotenv from "dotenv";
import { buildApp } from "./app.js";

dotenv.config();

const port = Number.parseInt(process.env.PORT ?? "4000", 10);
const corsOrigin = process.env.CORS_ORIGIN ?? "http://localhost:5173";

const app = buildApp({ corsOrigin });

app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});
