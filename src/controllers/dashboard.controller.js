const catchAsync = require('../utils/catchAsync');
const dashboardService = require('../services/dashboard.service');

const getDashboardData = catchAsync(async (req, res) => {
  const matchFilter = {};
  if (req.user.role !== 'admin') {
    matchFilter.user = req.user._id;
  }
  
  const data = await dashboardService.getDashboardMetrics(matchFilter);
  res.send(data);
});

module.exports = {
  getDashboardData,
};
