const app = require('./src/app');
const port = 3000

app.listen(port,(err)=>{
    if (!err) {
        console.log(`> Server is running on ${port}`);
    }else{
        console.log(`> Server error:- ${err}`);        
    }
});

