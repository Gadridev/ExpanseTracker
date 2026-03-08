import Transaction from "../model/Transaction.js";
import getRangeDate from "../utils/getRangDate.js";
async function calculateBalance(Transaction) {
  const result = await Transaction.aggregate([
    {
      $group: {
        _id: "$type",
        total: { $sum: "$amount" },
      },
    },
  ]);
  let income = 0;
  let expense = 0;
  result.forEach((item) => {
    if (item._id === "income") income = item.total;
    if (item._id === "expense") expense = item.total;
  });
  return income - expense;
}
export const createTransaction = async (req, res, next) => {
  try {
    const { title, amount, type, category, date } = req.body;
    const balance = await calculateBalance(Transaction);
    if (type === "expense" && balance < amount) {
      return res.status(400).json({
        status: "fail",
        message: "Insufficient balance",
        currentBalance: balance,
      });
    }
    const transaction = await Transaction.create({
      title,
      amount,
      type,
      category,
      date,
    });
    const newBalance = type === "income" ? balance + amount : balance - amount;
    res.status(201).json({
      status: "success",
      data: transaction,
      balance: newBalance,
    });
  } catch (err) {
    next(err);
  }
};

export async function getTransaction(req, res, next) {
  try {
    const {
      page = 1,
      limit = 10,
      type,
      category,
      date,
      startDate,
      endDate,
    } = req.query;
    const filter = {};
    if (type) {
      filter.type = type;
    }
    if (category) {
      filter.category = category;
    }
    if (date) {
      const { start, end } = getRangeDate(date);
      console.log(start,end)
      filter.date = { $gte: start, $lte: end };
    }
    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) filter.date.$lte = new Date(endDate);
    }
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      Transaction.find(filter)
        .sort({ date: -1 })
        .skip(skip)
        .limit(Number(limit))
        .populate("category"),
      Transaction.countDocuments(filter),
    ]);
  
    res.json({
      status: "success",
      results: data.length,
      page: Number(page),
      totalPages: Math.ceil(total / limit),
      data,
    });
  } catch (err) {
    next(err);
  }
}
export const getBalance = async (req, res, next) => {
  try {
    const balance = await calculateBalance();
    res.json({ status: "success", balance });
  } catch (err) {
    next(err);
  }
};
