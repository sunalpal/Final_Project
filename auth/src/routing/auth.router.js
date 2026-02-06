const express = require('express');
const router = express.Router();
const { register } = require('../controller/auth.controller');
const { registerUserValidations } = require('../middleware/validator.middleware');

router.post('/register',registerUserValidations, register);

module.exports = router;
