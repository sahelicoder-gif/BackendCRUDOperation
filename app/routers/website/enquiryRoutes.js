let express=require('express')
const { enquiryView,enquiryInsert,enquirydelete,enquiryUpdate } = require('../../controllers/website/UserEnquiryConrollers')
let enquiryRouter=express.Router()

enquiryRouter.get('/get',enquiryView)
enquiryRouter.post('/insert',enquiryInsert)
enquiryRouter.delete('/delete/:id',enquirydelete)
enquiryRouter.put('/update/:id', enquiryUpdate)


module.exports=enquiryRouter