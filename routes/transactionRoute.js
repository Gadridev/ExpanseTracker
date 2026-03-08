import express from "express";
import {
  createTransaction,
  getBalance,
  getTransaction,
} from "../controller/TransactionController.js";
import { getMonthlyStats } from "../controller/StatController.js";

import validate from "../middleware/ValidationMiddleware.js";
import createTransactionValidator from "../validator/transactionValidator.js";

const router = express.Router();
router.get("/transactions/stats", getMonthlyStats);
router.post("/", createTransactionValidator, validate, createTransaction);
router.get("/", getTransaction);
router.get("/balance", getBalance);
export default router;