const Employee = require('../model/employee/employee.model');


const createEmployeeController = async (req, res) => {
    try {
        console.log("> Create Employee API");

        const data = req.body;

        if (data.emp_name == "") {
            return res.status(404).json({ message: 'Employee name not found', status: false, data: null });
        }
        if (data.emp_email == "") {
            return res.status(404).json({ message: 'Employee email not found', status: false, data: null });
        }
        if (data.emp_number == "") {
            return res.status(404).json({ message: 'Employee number not found', status: false, data: null });
        }

        const record = await Employee.create(data)

        res.status(201).json({ message: 'Employee data created', status: true, data: record });

    } catch (error) {
        return res.status(500).json({ message: 'Internal Server Error', err: error, status: false, data: null });
    }
}

const retrieveEmployeesController = async (req, res) => {
    try {
        console.log("> Retrieve Employees API");

        const records = await Employee.find();

        res.status(200).json({ message: 'Employees data retrieved', status: true, data: records });


    } catch (error) {
        return res.status(500).json({ message: 'Internal Server Error', err: error, status: false, data: null });
    }
}

const retrieveSingleEmployeesController = async (req, res) => {
    try {
        console.log("> Retrieve Single Employee API");

        const { id } = req.params;

        const record = await Employee.findById(id);

        res.status(200).json({ message: 'Single Employee data retrieved', status: true, data: record });


    } catch (error) {
        return res.status(500).json({ message: 'Internal Server Error', err: error, status: false, data: null });
    }
}

const deleteEmployeeController = async (req, res) => {
    try {
        console.log("> Delete Employee API");

        const { id } = req.params;

        const exist = await Employee.findById(id);

        if (!exist) {
            return res.status(404).json({ message: 'data not found or already deleted', status: false, data: null });
        }

        const record = await Employee.findByIdAndDelete(id);

        res.status(200).json({ message: 'Employee data Deleted', status: true, data: record });


    } catch (error) {
        return res.status(500).json({ message: 'Internal Server Error', err: error, status: false, data: null });
    }
}

const upadateEmployeeController = async (req, res) => {

    try {
        console.log("> Update Employee API");

        const { id } = req.params;
        const data = req.body;

        const exist = await Employee.findById(id);

        if (!exist) {
            return res.status(404).json({ message: 'employee not found or deleted', status: false, data: null });
        }

        if (data.emp_name == "") {
            return res.status(404).json({ message: 'Employee name not found', status: false, data: null });
        }
        if (data.emp_email == "") {
            return res.status(404).json({ message: 'Employee email not found', status: false, data: null });
        }
        if (data.emp_number == "") {
            return res.status(404).json({ message: 'Employee number not found', status: false, data: null });
        }

        const record = await Employee.findOneAndReplace({ _id: id }, data, { returnDocument: 'after', runValidators: true })

        res.status(201).json({ message: 'Employee data created', status: true, data: record });

    } catch (error) {
        return res.status(500).json({ message: 'Internal Server Error', err: error, status: false, data: null });
    }

}

const retrieveEmployeeDataByPaginationController = async (req, res) => {
    try {
        console.log("> Retrieve Employees Data by Pagination API");

        const page = Number(req.query.page ?? 1);
        const limit = Number(req.query.limit ?? 10);

        const skip = (page - 1) * limit;

        const totalRecords = await Employee.countDocuments();
        const totalPages = Math.ceil(totalRecords / limit);

        const records = await Employee.find().skip(skip).limit(limit);

        return res.status(200).json({
            message: 'Pagination data retrieved',
            status: true,
            data: records,
            pagination: {
                currentPage: page,
                limit: limit,
                totalRecords: totalRecords,
                totalPages: totalPages
            }
        })

    } catch (error) {
        return res.status(500).json({ message: 'Internal Server Error', err: error, status: false, data: null });
    }
}

const searchEmployeeController = async (req, res) => {
    try {

        console.log("> Search Employee by name API");

        const { search } = req.query;

        if (search) {
            const records = await Employee.find({
                emp_name: {
                    $regex: search,
                    $options: 'i'
                }
            });
            
            return res.status(200).json({ message: 'Records Searched based on Employee name', status: true, data: records });
        }


    } catch (error) {
        return res.status(500).json({ message: 'Internal Server Error', err: error, status: false, data: null });
    }
}


module.exports = { createEmployeeController, retrieveEmployeesController, retrieveSingleEmployeesController, deleteEmployeeController, upadateEmployeeController, retrieveEmployeeDataByPaginationController, searchEmployeeController }