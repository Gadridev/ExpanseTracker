import express from "express";
import ErrorMiddleware from "./middleware/ErrorMiddleware.js";
import categoryRouter from "./routes/categoryRoute.js"
import transactionRouter from "./routes/transactionRoute.js"


const app = express();
app.use(express.json());
app.use("/api/v1/transaction/", transactionRouter);
app.use("/api/v1/category", categoryRouter);

// 404 — must be before ErrorMiddleware so unmatched requests get a response
app.use((req, res, next) => {
  res.status(404).json({ status: "fail", message: "Route not found" });
});

app.use(ErrorMiddleware);

export default app;
