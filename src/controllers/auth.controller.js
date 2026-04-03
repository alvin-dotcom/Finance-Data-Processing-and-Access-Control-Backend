const catchAsync = require('../utils/catchAsync');
const authService = require('../services/auth.service');
const userService = require('../services/user.service');
const tokenService = require('../services/token.service');

const register = catchAsync(async (req, res) => {
  const user = await userService.createUser({ ...req.body, role: 'admin' });
  const token = tokenService.generateToken(user._id);
  res.status(201).send({ user, token });
});

const login = catchAsync(async (req, res) => {
  const { email, password } = req.body;
  const user = await authService.loginUserWithEmailAndPassword(email, password);
  const token = tokenService.generateToken(user._id);
  res.send({ user, token });
});

module.exports = {
  register,
  login,
};
