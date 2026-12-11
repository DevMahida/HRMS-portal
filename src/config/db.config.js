const mongoose = require('mongoose');


const db = () => {
    mongoose.connect('mongodb://localhost:27017/hrms')
        .then(() => console.log('> DB Connected!'))
        .catch((err) => console.log(`> DB Error:- ${err}`));
}

module.exports = db;
