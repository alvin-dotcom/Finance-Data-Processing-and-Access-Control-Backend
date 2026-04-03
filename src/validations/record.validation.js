const Joi = require('joi');

const createRecord = {
  body: Joi.object().keys({
    amount: Joi.number().required(),
    type: Joi.string().required().valid('income', 'expense'),
    category: Joi.string().required(),
    date: Joi.date(),
    notes: Joi.string().allow('', null),
  }),
};

const getRecords = {
  query: Joi.object().keys({
    type: Joi.string().valid('income', 'expense'),
    category: Joi.string(),
    startDate: Joi.date(),
    endDate: Joi.date(),
    sortBy: Joi.string(),
    limit: Joi.number().integer(),
    page: Joi.number().integer(),
  }),
};

const getRecord = {
  params: Joi.object().keys({
    recordId: Joi.string().required(),
  }),
};


const updateRecord = {
  params: Joi.object().keys({
    recordId: Joi.string().required(),
  }),
  body: Joi.object()
    .keys({
      amount: Joi.number(),
      type: Joi.string().valid('income', 'expense'),
      category: Joi.string(),
      date: Joi.date(),
      notes: Joi.string().allow('', null),
    })
    .min(1),
};

const deleteRecord = {
  params: Joi.object().keys({
    recordId: Joi.string().required(),
  }),
};

module.exports = {
  createRecord,
  getRecords,
  getRecord,
  updateRecord,
  deleteRecord,
};
