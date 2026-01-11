import "dotenv/config";
import express from "express";
import cors from "cors";
import parseRoute from "./routes/parse.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/api/parse", parseRoute);

app.get("/", (req, res) => {
  res.json({ status: "Appointment AI running" });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
