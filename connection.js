import mongoose from 'mongoose';
const url="mongodb://localhost:27017/stackbatch1011"
mongoose.connect(url);
console.log("Successfully connected to mongodb database....");
