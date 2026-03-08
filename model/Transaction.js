import mongoose from "mongoose"

const transactionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },

    amount: {
      type: Number,
      required: [true, "Amount is required"],
      min: [0.01, "Amount must be greater than 0"],
    },

    type: {
      type: String,
      enum: {
        values: ["income", "expense"],
        message: "Type must be income or expense",
      },
      required: true,
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: function () {
        return this.type === "expense";
      },
    },
    date: {
      type: Date,
      required: [true, "Date is required"],
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

const Transaction=mongoose.model("Transaction", transactionSchema);
export default Transaction;