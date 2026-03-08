import Transaction from "../model/Transaction.js";

export const getMonthlyStats = async (req, res, next) => {
  try {
    const { month, year } = req.query;
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 0, 23, 59, 59);
    const stats = await Transaction.aggregate([
      { $match: { date: { $gte: start, $lte: end } } },
      {
        $group: {
          _id: { type: "$type", category: "$category" },
          total: { $sum: "$amount" },
        },
      },
    ]);
    let income = 0;
    let expense = 0;
    const categories = [];

    stats.forEach(s => {
      if (s._id.type === "income") income += s.total;
      if (s._id.type === "expense") {
        expense += s.total;
        categories.push({
          category: s._id.category,
          total: s.total,
        });
      }
    });

    const categoryStats = categories.map(c => ({
      category: c.category,
      total: c.total,
      percentage: Number(((c.total / expense) * 100).toFixed(2)),
    }));

    res.json({
      status: "success",
      month: Number(month),
      year: Number(year),
      totalIncome: income,
      totalExpense: expense,
      balance: income - expense,
      categories: categoryStats,
    });
  } catch (err) {
    next(err);
  }
};