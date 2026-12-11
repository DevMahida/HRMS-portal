const express = require('express');
const bodyParser = require('body-parser');

const db = require('./config/db.config');
const routes = require('./routes/routes');
const app = express();

// db connection
db();

app.get('/',(req,res)=>{
    res.status(200).json({message:'welcome to backend'});
});

// understand json
app.use(express.json());

// understand body
app.use(bodyParser.urlencoded());

// api route
app.use('/api',routes);


module.exports = app;