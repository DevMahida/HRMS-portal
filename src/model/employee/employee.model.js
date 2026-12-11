const mongoose = require('mongoose');

// e_name,e_email,e_number,

const employeeSchema = new mongoose.Schema({
    emp_name:{
        type:String,
        required:true
    },
    emp_email:{
        type:String,
        required:true
    },
    emp_number:{
        type:Number,
        required:true
    }
});


const Employee = mongoose.model('employee',employeeSchema);

module.exports = Employee;