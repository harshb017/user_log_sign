let mongoose=require("mongoose")
let usermodel=mongoose.Schema({
    name:{
        type:String,
    },email:{
        type:String,
    },password:{
        type:String,
    }
    
})
let user=mongoose.model("user",usermodel)
module.exports=user