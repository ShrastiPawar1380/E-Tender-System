import './connection.js';

import RegisterSchemaModel from '../schema/RegisterSchema.js';
import CategorySchemaModel from '../schema/CategorySchema.js';
import SubCategorySchemaModel from '../schema/SubCategorySchema.js';
import TenderSchemaModel from '../schema/TenderSchema.js';
import TenderQuateSchemaModel from '../schema/TenderQuateSchema.js';

class UserModel
{
  
 fetchQuateTender(condition_obj)
 {
  return new Promise((resolve,reject)=>{
    TenderQuateSchemaModel.find(condition_obj,(err,result)=>{
      err ? reject(err) : resolve(result);        
    })    
  }) 
 }
 
 fetchTender(condition_obj)
 {
  return new Promise((resolve,reject)=>{
    TenderQuateSchemaModel.find(condition_obj,(err,result)=>{
      err ? reject(err) : resolve(result);        
    })    
  }) 
 }

 addTenderQuateModel(tDetails)
 {
  return new Promise((resolve,reject)=>{
    // a document instance
    var obj = new TenderQuateSchemaModel(tDetails);
     
    // save model to database
    obj.save((err,result)=>{
      err ? reject(err) : resolve(result) ;            
    });
  
  });  
 }
 
  /*registerUpdateMasterModel(cData,uData)
  {
    return new Promise((resolve,reject)=>{
        // to update data in collection
        RegisterSchemaModel.update(cData,uData,(err,result)=>{
          err ? reject(err) : resolve(result);        
        });
    });  
  }

  manageUserStatusModel(sDetails)
  {
    return new Promise((resolve,reject)=>{
      if(sDetails.status=="block")
      {
        // to update status in collection
        RegisterSchemaModel.update({"_id":parseInt(sDetails._id)},{"status":0},(err,result)=>{
          err ? reject(err) : resolve(result);        
        });
      }
      else if(sDetails.status=="verify")
      {
        // to update status in collection
        RegisterSchemaModel.update({"_id":parseInt(sDetails._id)},{"status":1},(err,result)=>{
          err ? reject(err) : resolve(result);        
        });
      }
      else
      {
        // to remove record from collection
        RegisterSchemaModel.remove({"_id":parseInt(sDetails._id)},(err,result)=>{
          err ? reject(err) : resolve(result);        
        });
      }
    });  
  }   

 addCategoryModel(cDetails)
 {
  return new Promise((resolve,reject)=>{
    // a document instance
    var obj = new CategorySchemaModel(cDetails);
     
    // save model to database
    obj.save((err,result)=>{
      err ? reject(err) : resolve(result) ;            
    });
  
  });
 }

 fetchCategory(condition_obj)
 {
  return new Promise((resolve,reject)=>{
    CategorySchemaModel.find(condition_obj,(err,result)=>{
      err ? reject(err) : resolve(result);        
    })    
  }) 
 }

 fetchTender(condition_obj)
 {
  return new Promise((resolve,reject)=>{
    TenderSchemaModel.find(condition_obj,(err,result)=>{
      err ? reject(err) : resolve(result);        
    })    
  }) 
 }



 addSubCategoryModel(scDetails)
 {
  return new Promise((resolve,reject)=>{
    // a document instance
    var obj = new SubCategorySchemaModel(scDetails);
     
    // save model to database
    obj.save((err,result)=>{
      err ? reject(err) : resolve(result) ;            
    });
  
  });
 }

 fetchSubCategory(condition_obj)
 {
  return new Promise((resolve,reject)=>{
    SubCategorySchemaModel.find(condition_obj,(err,result)=>{
      err ? reject(err) : resolve(result);        
    })    
  }) 
 }*/

}

export default new UserModel();