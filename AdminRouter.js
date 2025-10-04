import express from 'express';
import AdminController from '../controller/AdminController.js';
import UserController from '../controller/UserController.js';
import * as url from 'url';
import * as path from 'path';

const router = express.Router();
const __dirname = url.fileURLToPath(new URL('.', import.meta.url));

//middleware to apply security : admin panel
/*router.use((req,res,next)=>{
 if(req.session.sunm==undefined || req.session.srole!="admin")
    res.redirect("/login");    
 next();
});*/

//middleware to fetch category list
var clist;
router.use("/addsubcategory",(req,res,next)=>{
 UserController.fetchCategory({}).then((result)=>{
  clist=result;
  next();        
 }).catch((err)=>{
  console.log(err);
 });  
});

//middleware to fetch subcategory list
var sclist;
router.use("/launcht",(req,res,next)=>{
 UserController.fetchSubCategory({}).then((result)=>{
  sclist=result;
  next();        
 }).catch((err)=>{
  console.log(err);
 });  
});

router.get("/",(req,res)=>{
 //console.log(req.session);   
 res.render("adminhome",{"sunm":req.session.sunm});
});

router.get("/epadmin",(req,res)=>{
 AdminController.fetchUsers({"email":req.session.sunm}).then((result)=>{
  //console.log(result);
  var m,f;
  if(result[0].gender=="male")
    m="checked";
  else
    f="checked";  
  res.render("epadmin",{"output":"","sunm":req.session.sunm,"userDetails":result[0],"m":m,"f":f});   
 }).catch((err)=>{
  console.log(err);   
 });   
});

router.post("/epadmin",(req,res)=>{
 var uDetails=req.body; 
 var uData={"name":uDetails.name,"mobile":uDetails.mobile,"address":uDetails.address,"city":uDetails.city,"gender":uDetails.gender};
 var cData={"email":uDetails.email};
 AdminController.registerUpdateMaster(cData,uData).then((result)=>{
  res.redirect("/admin/epadmin");    
 }).catch((err)=>{
  console.log(err);    
 });   
});

router.get("/cpadmin",(req,res)=>{
 res.render("cpadmin",{"sunm":req.session.sunm,"output":""});
});

router.post("/cpadmin",(req,res)=>{
 var opass=req.body.opass;
 var npass=req.body.npass;
 var cnpass=req.body.cnpass; 
 var sunm=req.session.sunm
 AdminController.fetchUsers({"email":sunm,"password":opass}).then((result)=>{
  var msg;
  if(result.length!=0)
  {
    if(npass==cnpass)
    {
      AdminController.registerUpdateMaster({"email":sunm},{"password":cnpass}).then((result)=>{
        res.render("cpadmin",{"sunm":sunm,"output":"Password changed , please login again...."});                 
      }).catch((err)=>{
        console.log(err);
      });
    } 
    else
      res.render("cpadmin",{"sunm":sunm,"output":"New & Confirm new password mismatch"});   
  }
  else
    res.render("cpadmin",{"sunm":sunm,"output":"Invalid old password"});   
 }).catch((err)=>{
  console.log(err);   
 });
});

router.get("/launcht",(req,res)=>{
 res.render("launchtender",{"sunm":req.session.sunm,"output":"","sclist":sclist});
});

router.post("/launcht",(req,res)=>{
 var tDetails=req.body;
 var tdoc=req.files.tdocname;
 var filename=Date.now()+"-"+tdoc.name;
 var filepath=path.join(__dirname,"../public/uploads/tenderdocs",filename);
 tDetails={...tDetails,"tdocname":filename};
 tdoc.mv(filepath,(err)=>{
    if(err)
     res.render("launchtender",{"output":"Tender uploading failed....","sunm":req.session.sunm,"sclist":sclist});      
    else
    {
     // insert tender details into database
     AdminController.addTender(tDetails).then((result)=>{
        res.render("launchtender",{"output":"Tender uploaded successfully....","sunm":req.session.sunm,"sclist":sclist});   
     }).catch((err)=>{
        console.log(err);   
     });    
    }
 });
});

router.get("/manageusers",(req,res)=>{
 AdminController.fetchUsers({"role":"user"}).then((result)=>{
  //console.log(result);
  res.render("manageusers",{"userDetails":result,"sunm":req.session.sunm});   
 }).catch((err)=>{
  console.log(err);   
 });
});

router.get("/manageuserstatus/:status/:_id",(req,res)=>{
 //console.log(req.params);
 AdminController.manageUserStatus(req.params).then((result)=>{
    res.redirect('/admin/manageusers');  
 }).catch((err)=>{
    console.log(err);
 });
});

router.get("/addcategory",(req,res)=>{
 res.render("addcategory",{"output":"","sunm":req.session.sunm});
});

router.post("/addcategory",(req,res)=>{
 //console.log(req.body);   
 //console.log(req.files);
 
 var catnm=req.body.catnm;
 var caticon=req.files.caticon;
 var filename=Date.now()+"-"+caticon.name;
 //console.log(catnm+"-------"+filename);
 var filepath=path.join(__dirname,"../public/uploads/categoryicons",filename);
 caticon.mv(filepath,(err)=>{
    if(err)
     res.render("addcategory",{"output":"Category uploading failed....","sunm":req.session.sunm});      
    else
    {
     // insert category into database
     AdminController.addCategory({"catnm":catnm,"caticonnm":filename}).then((result)=>{
        res.render("addcategory",{"output":"Category added successfully....","sunm":req.session.sunm});   
     }).catch((err)=>{
        console.log(err);   
     });    
    }
 });
});

router.get("/addsubcategory",(req,res)=>{
 res.render("addsubcategory",{"output":"","clist":clist,"sunm":req.session.sunm});
});

router.post("/addsubcategory",(req,res)=>{
 var catnm=req.body.catnm;
 var subcatnm=req.body.subcatnm;
 var caticon=req.files.caticon;
 var filename=Date.now()+"-"+caticon.name;
 var filepath=path.join(__dirname,"../public/uploads/subcategoryicons",filename);
 caticon.mv(filepath,(err)=>{
    if(err)
     res.render("addsubcategory",{"output":"SubCategory uploading failed....","clist":clist,"sunm":req.session.sunm});      
    else
    {
     // insert subcategory into database
     AdminController.addSubCategory({"catnm":catnm,"subcatnm":subcatnm,"subcaticonnm":filename}).then((result)=>{
        res.render("addsubcategory",{"output":"SubCategory added successfully....","clist":clist,"sunm":req.session.sunm});   
     }).catch((err)=>{
        console.log(err);   
     });    
    }
 });
});

export default router;