const express = require('express');
const router = express.Router();
// 1. Inga updateExpense-a puthusa import pannunga
const { getExpenses, addExpense, deleteExpense, updateExpense } = require('../controllers/expenseController');
const { protect } = require('../middleware/auth');

router.route('/')
  .get(protect, getExpenses)
  .post(protect, addExpense);

// 2. Inga put(protect, updateExpense) add pannunga
router.route('/:id')
  .delete(protect, deleteExpense)
  .put(protect, updateExpense); 

module.exports = router;