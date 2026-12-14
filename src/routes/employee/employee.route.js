const express = require('express');

const {createEmployeeController, retrieveEmployeesController, retrieveSingleEmployeesController, deleteEmployeeController,upadateEmployeeController, retrieveEmployeeDataByPaginationController, searchEmployeeController} = require('../../controller/employee.controller')

const route = express.Router();

// create employee
route.post('/create-employee',createEmployeeController);

// retrive data
route.get('/retrieve-employees',retrieveEmployeesController)

// retrieve single data
route.get('/retrieve-employee/:id',retrieveSingleEmployeesController)

// delete data
route.delete('/delete-employee/:id',deleteEmployeeController)

// update data
route.put('/update-employee/:id',upadateEmployeeController);

// pagination route
route.get('/employee-pagination', retrieveEmployeeDataByPaginationController);

// search employee by name Route
route.get('/search-employees-name', searchEmployeeController);

module.exports = route;