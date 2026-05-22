import express, { type Request, type Response } from "express";
import userRoute from "./routes/routes.js";
import "dotenv/config";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
const PORT = process.env.PORT ?? 8080;

app.get("/", (req: Request, res: Response) => {
  console.log("connect");
  res.json({ message: "hello" });
});

app.use("/api/", userRoute);

app.listen(PORT, () => {
  console.log(`server is running on http://localhost:${PORT}`);
});
