let e= require("express")
let m=require("mongoose")
let bc=require("bcryptjs"
)
let user=require('./db/db')
m.connect("mongodb://127.0.0.1:27017/db").then(()=>{
    console.log("Connected to MongoDB")
})
let app=e()
app.use(e.json())

app.post("/add",async(req,res)=>{
    let {name,email,password}=req.body
    let hash =await bc.hash(password,10)

    let userdata=new user({
        name,email,password:hash
    })
    await userdata.save()
    console.log(userdata)
    res.send("doneee")





})

app.post("/login",async(req,res)=>{
    let {email,password}=req.body
   let vaild=await user.findOne({email})
  
  let vaildpass= bc.compare(password,vaild.password)
  if(!vaildpass){
res.send("")
  }
})
app.listen(3000,()=>{
    console.log("server is running on port 3000")

})