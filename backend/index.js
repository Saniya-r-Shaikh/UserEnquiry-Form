let express = require('express');
let mongoose = require('mongoose');
let cors = require('cors');
const enquiryRoute = require('./App_be/routes/web/enquiryRoutes');
require('dotenv').config();
let app = express();
app.use(cors());

app.use(express.json());

//Routes
app.use('/api/web/enquiry' , enquiryRoute)

mongoose.connect(process.env.DBURL).then(()=>{
    console.log("connected to mongoDB");
    app.listen(process.env.PORT || 3000 , () =>{
        console.log("Server is Running");
    })
}).catch((err)=>{console.log(err)});