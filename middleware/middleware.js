let mytoken="12345";
let checkToken=(req,res,next)=>{
  const token=req.query.token;
  if (token === undefined || token === "" || token === null) {
   return res.send({status:0, msg:"token missing"});
}
    if(token!=mytoken)
  {
    return res.send({status:0,
      "msg":"please fill the right token"
    })
  }
  next();
}
module.exports = { checkToken };