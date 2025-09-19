//using models we can store the products in the database
import mongoose from "mongoose";
 const foodSchema = new mongoose.Schema({
    name:{type: String,required: true },
    description:{type:String,required:true},
    price:{type:Number,required:true},
    image:{type:String,required:true},
    category:{type:String,required:true}
 })

 const foodModel = mongoose.models.food || mongoose.model("food",foodSchema)//can create this model only once so we use or operator to avoid creating the same again and again

 export default foodModel