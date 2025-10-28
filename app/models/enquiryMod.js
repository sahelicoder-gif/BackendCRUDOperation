let mongoose=require('mongoose')
let User=new mongoose.Schema({
name:{
    type:String,
    required:true,
},
age:{
    type:Number,
    required:true,
    unique:true,
}
})

let enquiryMod=mongoose.model("NikitaColl",User)
module.exports = { enquiryMod };