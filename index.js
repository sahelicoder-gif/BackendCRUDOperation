let express=require('express')
let mongoose=require('mongoose');
const { enquiryView, enquiryInsert,enquirydelete,enquiryUpdate } = require('./app/controllers/website/UserEnquiryConrollers');
const enquiryRouter = require('./app/routers/website/enquiryRoutes');

let app=express()
require('dotenv').config();
app.use(express.json())
app.use('/web/api/enquiry',enquiryRouter)

mongoose.connect(process.env.URL,).then(()=>{
    console.log("suceefully connected")
    app.listen(process.env.PORT,()=>{
    console.log('suceesfully')
})
})
