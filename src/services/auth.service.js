const userService = require('./user.service');
const ApiError = require('../utils/apiError');

const loginUserWithEmailAndPassword = async (email, password) => {
  const user = await userService.getUserByEmail(email);
  if (!user || !(await user.isPasswordMatch(password))) {
    throw new ApiError(401, 'Incorrect email or password');
  }
  if (!user.isActive) {
    throw new ApiError(401, 'Account is disabled');
  }
  return user;
};

module.exports = {
  loginUserWithEmailAndPassword,
};
