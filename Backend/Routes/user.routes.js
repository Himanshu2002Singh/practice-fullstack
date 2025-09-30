const express = require('express');
const {registration, login } = require('../Controller/user.controller')
const verify = require('../Middleware/authmiddleware')
const router = express.Router()

router.post('/register',registration)
router.post('/login',login)

module.exports= router