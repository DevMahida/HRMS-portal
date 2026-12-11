const express = require('express');
const employeeRoute = require('./employee/employee.route');
const { model } = require('mongoose');

const routes = express.Router();

routes.use('/employee',employeeRoute);


module.exports = routes;