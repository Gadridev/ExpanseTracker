import  {body} from "express-validator";

 const  createTransactionValidator = [
  body("title")
    .notEmpty()
    .withMessage("Title is required"),
  body("amount")
    .isFloat({ gt: 0 })
    .withMessage("Amount must be a number greater than 0"),
  body("type")
    .isIn(["income", "expense"])
    .withMessage("Type must be income or expense"),

  body("category")
    .if(body("type").equals("expense"))
    .notEmpty()
    .withMessage("Category is required for expenses"),
  body("date")
    .isISO8601()
    .withMessage("Date must be a valid ISO date"),
];
export default createTransactionValidator