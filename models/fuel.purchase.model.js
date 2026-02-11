import mongoose from "mongoose";
const fuelPurchaseSchema=new mongoose.Schema({
    fuelType:{
        type:String,
        required:true,
        enum:["petrol","diesel","lpg","cng"],

    },
    supplier:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Supplier",
        required:true,
    },
    quantity:{
        type:Number,
        required:true,
        min:0,
    },
    totalAmount:{
        type:Number,
        required:true,
        min:0,
    },
    invoiceFile:{
        type:String,
    },
    note:{
        type:String,
        trim:true,
    },
},{timestamp:true})
const FuelPurchase=mongoose.model("FuelPurchase",fuelPurchaseSchema)
export default FuelPurchase;