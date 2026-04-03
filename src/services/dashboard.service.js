const mongoose = require('mongoose');
const Record = require('../models/Record');

const getDashboardMetrics = async (matchFilter) => {
  const match = { ...matchFilter, isDeleted: false };
  
  // Totals
  const totals = await Record.aggregate([
    { $match: match },
    {
      $group: {
        _id: '$type',
        total: { $sum: '$amount' },
      },
    },
  ]);

  let totalIncome = 0;
  let totalExpenses = 0;

  totals.forEach((t) => {
    if (t._id === 'income') totalIncome = t.total;
    if (t._id === 'expense') totalExpenses = t.total;
  });

  const netBalance = totalIncome - totalExpenses;

  // Category-wise Aggregation
  const categoryWise = await Record.aggregate([
    { $match: match },
    {
      $group: {
        _id: { type: '$type', category: '$category' },
        total: { $sum: '$amount' },
      },
    },
    {
      $project: {
        type: '$_id.type',
        category: '$_id.category',
        total: 1,
        _id: 0,
      },
    },
    { $sort: { total: -1 } }
  ]);

  // Monthly trends (last 6 months or based on data)
  const monthlyTrends = await Record.aggregate([
    { $match: match },
    {
      $group: {
        _id: {
          year: { $year: '$date' },
          month: { $month: '$date' },
          type: '$type',
        },
        total: { $sum: '$amount' },
      },
    },
    { $sort: { '_id.year': 1, '_id.month': 1 } }
  ]);

  // Recent 5 transactions
  const recentTransactions = await Record.find(match)
    .sort({ date: -1, createdAt: -1 })
    .limit(5);

  return {
    totalIncome,
    totalExpenses,
    netBalance,
    categoryWise,
    monthlyTrends,
    recentTransactions,
  };
};

module.exports = {
  getDashboardMetrics,
};
