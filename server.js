let express=require('express');
const { checkToken } = require('./middleware/middleware.js');
require('dotenv').config()
app=express();
app.use(express.json());// inbuild middle ware 
console.log(process.env.CheckToken)
// let checkToken=(req,res,next)=>{
//   const token=req.query.token;
//   if (token === undefined || token === "" || token === null) {
//    return res.send({status:0, msg:"token missing"});
// }
//     if(token!=mytoken)
//   {
//     return res.send({status:0,
//       "msg":"please fill the right token"
//     })
//   }
//   next();
// }
//app.use(checkToken)// middle ware 





// this is the route tokenigetion 
app.get("/news",checkToken,(req,res)=>{//http://localhost:8000/news 
  res.send({"status":1,
    "Message":"get api"
  })
})


// this is the parems id when we need to dynamic routing
app.get("/news/:id",(req,res)=>{
  let currentId=req.params.id
  console.log(currentId)
  res.send({"status":1,
    "Message":"get api",
    "currentId":currentId})
})


app.post("/login",(req,res)=>{
  
  res.send({"status":1,
    "Message":"this is the login data",
    "data":req.body})
});

app.listen(process.env.PORT)