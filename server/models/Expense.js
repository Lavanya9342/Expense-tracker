const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  amount: { type: Number, required: true },
  category: { type: String, required: true, enum: ['Food', 'Travel', 'Shopping', 'Bills', 'Entertainment', 'Other'] },
  date: { type: Date, default: Date.now },
  description: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Expense', expenseSchema);