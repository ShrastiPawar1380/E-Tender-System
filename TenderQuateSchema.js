//Require Mongoose
import mongoose from 'mongoose';
import uniqueValidator from 'mongoose-unique-validator';

const TenderQuateSchema = mongoose.Schema({
  _id: Number,
  tid: Number,
  description: {
    type: String,
    required: [true,"Description is required"],
    trim: true
  },
  tdocname: {
    type: String,
    required: [true,"Tender doc is required"],
    trim: true
  },
  info: String
});

// Apply the uniqueValidator plugin to RegisterSchema.
TenderQuateSchema.plugin(uniqueValidator);

// compile schema to model
const TenderQuateSchemaModel = mongoose.model('t11_tmp', TenderQuateSchema ,'tenderquate');

export default TenderQuateSchemaModel;



