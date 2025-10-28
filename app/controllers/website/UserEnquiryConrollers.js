const { enquiryMod } = require("../../models/enquiryMod");

let enquiryInsert=(req,res)=>{
    let {name,age}=req.body;

    let insertapi= new enquiryModyMod({
        name:name,age:age
    })
    insertapi.save().then(()=>{
        console.log('connecte on port')
    })
    res.send(insertapi)
}
let enquiryUpdate=async(req,res)=>{
    let id=req.params.id;
     let {name,age}=req.body;
    let uodateap=await enquiryMod.updateOne({_id:id},{$set:{name:name,age:age}})
    res.send(uodateap)
}
let enquirydelete=async(req,res)=>{
    let id=req.params.body;
    let deleteap=await enquiryMod.deleteOne({_id:id})
    res.send(deleteap)
}
let enquiryView=async(req,res)=>{
// let {name,age}=req.body;
let get=await enquiryMod.find()
res.send(get)
   
}
module.exports={enquiryInsert,enquiryUpdate,enquirydelete,enquiryView}