import mongoose from 'mongoose';
import uniqueValidator from 'mongoose-unique-validator';

const FeedbackSchema = mongoose.Schema({
  _id: Number,
  name: {
    type: String,
    required: [true,"Name is required"],
    lowercase: true,
    trim: true,
  },
  email: {
    type: String,
    required: [true,"Username is required"],
    unique: true,
    lowercase: true,
    trim: true
  },
  
  message: {
    type: String,
    required: [true,"Message is required"],
    trim: true
  },
  
  role: String,
  status: Number,
  info: String
});

// Apply the uniqueValidator plugin to RegisterSchema.
FeedbackSchema.plugin(uniqueValidator);

// compile schema to model
const FeedbackSchemaModel = mongoose.model('reg_tmp', FeedbackSchema ,'feedback');

export default FeedbackSchemaModel