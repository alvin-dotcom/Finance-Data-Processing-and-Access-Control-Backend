const express = require('express');
const auth = require('../middleware/authMiddleware');
const validate = require('../middleware/validateMiddleware');
const recordValidation = require('../validations/record.validation');
const recordController = require('../controllers/record.controller');

const router = express.Router();

router.use(auth); // Requires authentication

router
  .route('/')
  .post(validate(recordValidation.createRecord), recordController.createRecord)
  .get(validate(recordValidation.getRecords), recordController.getRecords);

router
  .route('/:recordId')
  .get(validate(recordValidation.getRecord), recordController.getRecord)
  .patch(validate(recordValidation.updateRecord), recordController.updateRecord)
  .delete(validate(recordValidation.deleteRecord), recordController.deleteRecord);

module.exports = router;
