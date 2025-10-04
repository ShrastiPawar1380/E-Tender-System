import IndexModel from '../models/IndexModel.js';
import sendEmail from '../controller/MailController.js';

class IndexController 
{
 registerUser(userDetails,cb)
 {
  return new Promise((resolve,reject)=>{
    IndexModel.fetchUsers({}).then((result)=>{
     var l=result.length;
     var _id=(l==0)?1:result[l-1]._id+1;
     userDetails={...userDetails,"_id":_id,"status":0,"role":"user","info":Date()}   
     IndexModel.registerUserModel(userDetails).then((result)=>{
        sendEmail(userDetails.email,userDetails.password);
        resolve(result);    
     }).catch((err)=>{
        reject(err);            
     });   
    }).catch((err)=>{
     reject(err);    
    });
  })   
 }
 
 userLogin(userDetails)
 {
   userDetails={...userDetails,"status":1};
   return new Promise((resolve,reject)=>{
    IndexModel.fetchUsers(userDetails).then((result)=>{
      var l=result.length;
      var s=(l==0)?0:((result[0].role=="admin")?1:2);
      resolve({"s":s,"userDetails":result[0]});      
    }).catch((err)=>{
      reject(err);  
    });   
   });
 }
}

export default new IndexController();