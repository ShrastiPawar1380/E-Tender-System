import IndexModel from '../models/IndexModel.js';
import AdminModel from '../models/AdminModel.js';

class AdminController 
{
 cpAdmin(sunm,cnpass) 
 {
  return new Promise((resolve,reject)=>{
    AdminModel.cpAdminModel(condition_obj).then((result)=>{
      resolve(result);      
    }).catch((err)=>{
      reject(err);  
    });   
   }); 
 }
 fetchUsers(condition_obj)
 {
   return new Promise((resolve,reject)=>{
    IndexModel.fetchUsers(condition_obj).then((result)=>{
      resolve(result);      
    }).catch((err)=>{
      reject(err);  
    });   
   });
 }

 manageUserStatus(sDetails)
 {
  return new Promise((resolve,reject)=>{
    AdminModel.manageUserStatusModel(sDetails).then((result)=>{
      resolve(result);    
    }).catch((err)=>{
      reject(err);
    });
  }); 
 }

 registerUpdateMaster(cData,uData)
 {
  return new Promise((resolve,reject)=>{
    AdminModel.registerUpdateMasterModel(cData,uData).then((result)=>{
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
 }

 addTender(tDetails)
 {
  return new Promise((resolve,reject)=>{
    AdminModel.fetchTender({}).then((result)=>{
     var l=result.length;
     var _id=(l==0)?1:result[l-1]._id+1;
     tDetails={...tDetails,"_id":_id,"info":Date()}   
     AdminModel.addTenderModel(tDetails).then((result)=>{
        resolve(result);    
     }).catch((err)=>{
        reject(err);            
     });   
    }).catch((err)=>{
     reject(err);    
    });
  }) 
 }

 addSubCategory(scDetails)
 {
  return new Promise((resolve,reject)=>{
    AdminModel.fetchSubCategory({}).then((result)=>{
     var l=result.length;
     var _id=(l==0)?1:result[l-1]._id+1;
     scDetails={...scDetails,"_id":_id}   
     AdminModel.addSubCategoryModel(scDetails).then((result)=>{
        resolve(result);    
     }).catch((err)=>{
        reject(err);            
     });   
    }).catch((err)=>{
     reject(err);    
    });
  }) 
 }

 

}

export default new AdminController();