const User = require('../models/User');
const ApiError = require('../utils/apiError');

const createUser = async (userBody) => {
  if (await User.isEmailTaken(userBody.email)) {
    throw new ApiError(400, 'Email already taken');
  }
  return User.create(userBody);
};

const queryUsers = async (filter, options) => {
  const { limit = 10, page = 1, sortBy = 'createdAt:desc' } = options;
  const skip = (page - 1) * limit;

  const sortRegex = /(.*):(.*)/;
  const match = sortBy.match(sortRegex);
  const sort = {};
  if (match) {
    sort[match[1]] = match[2] === 'desc' ? -1 : 1;
  } else {
    sort[sortBy] = 1;
  }

  const users = await User.find(filter).sort(sort).skip(skip).limit(limit).select('-password');
  const total = await User.countDocuments(filter);
  const totalPages = Math.ceil(total / limit);

  return {
    results: users,
    page: parseInt(page, 10),
    limit: parseInt(limit, 10),
    totalPages,
    totalResults: total,
  };
};

const getUserById = async (id) => {
  return User.findById(id).select('-password');
};

const getUserByEmail = async (email) => {
  return User.findOne({ email });
};

const updateUserById = async (userId, updateBody) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(404, 'User not found');
  }
  if (updateBody.email && (await User.isEmailTaken(updateBody.email, userId))) {
    throw new ApiError(400, 'Email already taken');
  }
  Object.assign(user, updateBody);
  await user.save();
  return User.findById(userId).select('-password');
};

const deleteUserById = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(404, 'User not found');
  }
  await user.deleteOne();
  return user;
};

module.exports = {
  createUser,
  queryUsers,
  getUserById,
  getUserByEmail,
  updateUserById,
  deleteUserById,
};
