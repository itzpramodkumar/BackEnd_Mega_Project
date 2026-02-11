import mongoose from "mongoose";
const fuelStockSchema=new mongoose.Schema({
    fuelType:{
        type:String,
        required:true,
        unique:true,
        enum:["petrol","diesel","lpg","cng"],
    },
    available:{
        type:Number,
        required:true,
        min:0,
    },
    capacity:{
        type:Number,
        required:true,
        min:0,
    },
    dailyConsumption:{
        type:Number,
        default:0,
        min:0,

    },
    lastUpdateAt:{
        type:Date,
        default:Date.now,

    },

},{timestamps:true});
const FuelStock=mongoose.model("FuelStock",fuelStockSchema);
export default FuelStock;