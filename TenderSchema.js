//Require Mongoose
import mongoose from 'mongoose';
import uniqueValidator from 'mongoose-unique-validator';

const TenderSchema = mongoose.Schema({
  _id: Number,
  title: {
    type: String,
    required: [true,"Title is required"],
    lowercase: true,
    trim: true,
  },
  subcatnm: {
    type: String,
    required: [true,"Category is required"],
    lowercase: true,
    trim: true
  },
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
  edate: {
    type: String,
    required: [true,"End date is required"],
    trim: true
  },
  info: String
});

// Apply the uniqueValidator plugin to RegisterSchema.
TenderSchema.plugin(uniqueValidator);

// compile schema to model
const TenderSchemaModel = mongoose.model('t_tmp', TenderSchema ,'tender');

export default TenderSchemaModel