const Record = require('../models/Record');
const ApiError = require('../utils/apiError');

const createRecord = async (recordBody, userId) => {
  recordBody.user = userId;
  return Record.create(recordBody);
};

const queryRecords = async (filter, options) => {
  filter.isDeleted = false; // Soft delete filter

  const { limit = 10, page = 1, sortBy = 'date:desc' } = options;
  const skip = (page - 1) * limit;

  const sortRegex = /(.*):(.*)/;
  const match = sortBy.match(sortRegex);
  const sort = {};
  if (match) {
    sort[match[1]] = match[2] === 'desc' ? -1 : 1;
  } else {
    sort[sortBy] = 1;
  }

  const records = await Record.find(filter)
    .populate('user', 'name email role')
    .sort(sort)
    .skip(skip)
    .limit(limit);

  const total = await Record.countDocuments(filter);
  const totalPages = Math.ceil(total / limit);

  return {
    results: records,
    page: parseInt(page, 10),
    limit: parseInt(limit, 10),
    totalPages,
    totalResults: total,
  };
};

const getRecordById = async (id, user) => {
  const record = await Record.findOne({ _id: id, isDeleted: false });
  if (!record) {
    throw new ApiError(404, 'Record not found');
  }
  // If not admin, ensure they own it
  if (user.role !== 'admin' && record.user.toString() !== user._id.toString()) {
     throw new ApiError(403, 'Forbidden');
  }
  return record;
};

const updateRecordById = async (recordId, updateBody, user) => {
  const record = await getRecordById(recordId, user);
  Object.assign(record, updateBody);
  await record.save();
  return record;
};

const deleteRecordById = async (recordId, user) => {
  const record = await getRecordById(recordId, user);
  record.isDeleted = true;
  await record.save();
  return record;
};

module.exports = {
  createRecord,
  queryRecords,
  getRecordById,
  updateRecordById,
  deleteRecordById,
};
