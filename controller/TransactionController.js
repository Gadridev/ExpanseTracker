import Transaction from "../Moodel/Transaction";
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