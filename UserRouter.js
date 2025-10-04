import express from 'express';
import * as url from 'url';
import * as path from 'path';
import AdminController from '../controller/AdminController.js';
import UserController from '../controller/UserController.js';

const router = express.Router();
const __dirname = url.fileURLToPath(new URL('.', import.meta.url));

//middleware to apply security : user panel
/*router.use((req,res,next)=>{
  if(req.session.sunm==undefined || req.session.srole!="user")
     res.redirect("/login");    
  next();
});*/

router.get("/",(req,res)=>{
 res.render("userhome",{"sunm":req.session.sunm});
});

router.get("/searchtenders",(req,res)=>{
 UserController.fetchCategory({}).then((result)=>{
  //console.log(result);
  res.render("searchtenders",{"cDetails":result,"sunm":req.session.sunm});    
  //res.json({"cDetails":result}); 
}).catch((err)=>{
  console.log(err);
 });
});

router.get("/showsubcategory/:catnm",(req,res)=>{
  UserController.fetchSubCategory(req.params).then((result)=>{
   res.render("showsubcategory",{"catnm":req.params.catnm,"scDetails":result,"sunm":req.session.sunm});    
  }).catch((err)=>{
   console.log(err);
  });
 });

router.get("/showtenders/:subcatnm",(req,res)=>{
  UserController.fetchTenders(req.params).then((result)=>{
   res.render("showtenders",{"subcatnm":req.params.subcatnm,"tDetails":result,"sunm":req.session.sunm});    
  }).catch((err)=>{
   console.log(err);
  });
}); 

router.get("/applytender",(req,res)=>{
 var urlobj=url.parse(req.url,true).query;
 var tid=urlobj.tid;
 var edate=urlobj.edate;
 var g1 = new Date();
 var g2 = new Date(edate);
 var status;
 if(g1.getTime()>g2.getTime())
  status=0
 else 
  status=1
 res.render("applytender",{"tid":urlobj.tid,"sunm":req.session.sunm,"status":status,"output":""});
});

router.post("/puttender",(req,res)=>{
  var tDetails=req.body;
  var tdoc=req.files.tdocname;
  var filename=Date.now()+"-"+tdoc.name;
  var filepath=path.join(__dirname,"../public/uploads/tenderdocs",filename);
  tDetails={...tDetails,"tdocname":filename,"uid":req.session.sunm};
  tdoc.mv(filepath,(err)=>{
     if(err)
      res.render("applytender",{"output":"Tender uploading failed....","sunm":req.session.sunm});      
     else
     {
      // insert tender details into database
      UserController.quateTender(tDetails).then((result)=>{
         res.redirect("/user/tendersuccess");   
      }).catch((err)=>{
         console.log(err);   
      });    
     }
  });
 });

 router.get("/tendersuccess",(req,res)=>{
  res.render("tendersuccess",{"sunm":req.session.sunm});
 });

 router.get('/funds', function (req, res, next) {
  var PAYPAL_URL = "https://www.sandbox.paypal.com/cgi-bin/webscr"
  var PAYPAL_ID = "sb-m43j81317944@business.example.com"
  res.render('funds', { 'PAYPAL_URL': PAYPAL_URL, 'PAYPAL_ID': PAYPAL_ID, 'sunm': req.session.sunm, 'amt': 100 });
});

router.get("/success",(req,res)=>{
  res.render("success",{"sunm":req.session.sunm});
});


router.get("/cancel",(req,res)=>{
  res.render("cancel",{"sunm":req.session.sunm});
});


export default router;