const catchAsync = require('../utils/catchAsync');
const pick = require('../utils/pick');
const recordService = require('../services/record.service');

const createRecord = catchAsync(async (req, res) => {
  const recordBody = { ...req.body };
  // If not admin, force the user to be the logged-in user
  if (req.user.role !== 'admin' || !recordBody.user) {
    recordBody.user = req.user._id;
  }
  const record = await recordService.createRecord(recordBody, req.user._id);
  res.status(201).send(record);
});

const getRecords = catchAsync(async (req, res) => {
  const filter = pick(req.query, ['type', 'category']);
  // Add user filter if not admin or if specific user not requested
  if (req.user.role !== 'admin') {
    filter.user = req.user._id;
  }
  
  if (req.query.startDate || req.query.endDate) {
      filter.date = {};
      if (req.query.startDate) filter.date.$gte = new Date(req.query.startDate);
      if (req.query.endDate) filter.date.$lte = new Date(req.query.endDate);
  }

  const options = pick(req.query, ['sortBy', 'limit', 'page']);
  const result = await recordService.queryRecords(filter, options);
  res.send(result);
});

const getRecord = catchAsync(async (req, res) => {
  const record = await recordService.getRecordById(req.params.recordId, req.user);
  res.send(record);
});

const updateRecord = catchAsync(async (req, res) => {
  const record = await recordService.updateRecordById(req.params.recordId, req.body, req.user);
  res.send(record);
});

const deleteRecord = catchAsync(async (req, res) => {
  await recordService.deleteRecordById(req.params.recordId, req.user);
  res.status(204).send();
});

module.exports = {
  createRecord,
  getRecords,
  getRecord,
  updateRecord,
  deleteRecord,
};
