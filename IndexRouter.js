import express from 'express';
import IndexController from '../controller/IndexController.js';
import IndexModel from '../models/IndexModel.js';
import * as url from 'url';
const router = express.Router();

//middleware to manage user details
var cunm,cpass;
cunm="";
cpass="";
router.use("/login",(req,res,next)=>{
 if(req.cookies.cunm!=undefined)
 {
  cunm=req.cookies.cunm;
  cpass=req.cookies.cpass;
 }
 next();
});

router.get("/",(req,res)=>{
 res.render("home");
});

router.get("/about",(req,res)=>{
 res.render("about");
});

router.get("/contact",(req,res)=>{
 res.render("contact");
});

router.get("/service",(req,res)=>{
 res.render("service");
});   

router.get("/register",(req,res)=>{
 res.render("register",{"output":""});
});

router.post("/register",(req,res)=>{
 //console.log(req.body);    
 IndexController.registerUser(req.body).then((result)=>{
    res.render("register",{"output":"User register successfully..."});
 }).catch((err)=>{
    console.log(err); 
    res.render("register",{"output":err});
 });
});

router.get("/checkEmailApi",(req,res)=>{
 var email=url.parse(req.url,true).query.email;
 var regex = `^${email}`;
 IndexModel.fetchUsers({"email":{$regex : regex }}).then((result)=>{
    res.send(result);
 }).catch((err)=>{
    console.log(err);
 });
});

router.get("/verify",(req,res)=>{
 var email=url.parse(req.url,true).query.emailid;  
 IndexModel.verifyuser({"email":email}).then((result)=>{
   res.redirect("/login");
 }).catch((err)=>{
   console.log(err);
 });
});

router.get("/login",(req,res)=>{
 if(req.session.sunm!=undefined)
 {
  req.session.sunm=undefined;
  req.session.srole=undefined;
 }   
 res.render("login",{"output":"","cunm":cunm,"cpass":cpass});
});

router.post("/login",(req,res)=>{
 var userDetails={"email":req.body.email,"password":req.body.password};   
 IndexController.userLogin(userDetails).then((result)=>{
    //to store user details in cookie on remember
    if(req.body.chk!=undefined)
    {
     res.cookie("cunm",req.body.email,{"maxAge":3600000});
     res.cookie("cpass",req.body.password,{"maxAge":3600000});        
    }
    if(result.s==1 || result.s==2)
    {
     req.session.sunm=result.userDetails.email;req.session.srole=result.userDetails.role;
    } 
    (result.s==0)?
    res.render("login",{"output":"Login failed , invalid user or verify your account...","cunm":cunm,"cpass":cpass}):((result.s==1)?res.redirect("/admin"):res.redirect("/user"));
 }).catch((err)=>{
    res.render("login",{"output":err,"cunm":cunm,"cpass":cpass});
 });
});

export default router;