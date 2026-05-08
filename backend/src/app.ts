import express from "express";
import cors from "cors";
import organizeRoutes from "./routes/organize.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", organizeRoutes);

export default app;
