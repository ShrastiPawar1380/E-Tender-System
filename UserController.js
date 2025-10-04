import IndexModel from '../models/IndexModel.js';
import AdminModel from '../models/AdminModel.js';
import UserModel from '../models/UserModel.js';

class UserController 
{
 fetchCategory(condition_obj)
 {
   return new Promise((resolve,reject)=>{
    AdminModel.fetchCategory(condition_obj).then((result)=>{
      resolve(result);      
    }).catch((err)=>{
      reject(err);  
    });   
   });
 }

 fetchSubCategory(condition_obj)
 {
   return new Promise((resolve,reject)=>{
    AdminModel.fetchSubCategory(condition_obj).then((result)=>{
      resolve(result);      
    }).catch((err)=>{
      reject(err);  
    });   
   });
 }

 fetchTenders(condition_obj)
 {
   return new Promise((resolve,reject)=>{
    AdminModel.fetchTender(condition_obj).then((result)=>{
      resolve(result);      
    }).catch((err)=>{
      reject(err);  
    });   
   });
 }

 quateTender(tDetails)
 {
  return new Promise((resolve,reject)=>{
    UserModel.fetchQuateTender({}).then((result)=>{
     var l=result.length;
     var _id=(l==0)?1:result[l-1]._id+1;
     tDetails={...tDetails,"_id":_id,"info":Date()}   
     UserModel.addTenderQuateModel(tDetails).then((result)=>{
        resolve(result);    
     }).catch((err)=>{
        reject(err);            
     });   
    }).catch((err)=>{
     reject(err);    
    });
  }) 
 }

 /*manageUserStatus(sDetails)
 {
  return new Promise((resolve,reject)=>{
    AdminModel.manageUserStatusModel(sDetails).then((result)=>{
      resolve(result);    
    }).catch((err)=>{
      reject(err);
    });
  }); 
 }

 addCategory(cDetails)
 {
  return new Promise((resolve,reject)=>{
    AdminModel.fetchCategory({}).then((result)=>{
     var l=result.length;
     var _id=(l==0)?1:result[l-1]._id+1;
     cDetails={...cDetails,"_id":_id}   
     AdminModel.addCategoryModel(cDetails).then((result)=>{
        resolve(result);    
     }).catch((err)=>{
        reject(err);            
     });   
    }).catch((err)=>{
     reject(err);    
    });
  }) 
 }*/

}

export default new UserController();