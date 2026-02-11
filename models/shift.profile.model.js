import mongoose from "mongoose";
const shiftShema=new mongoose.Schema(
    {
        name:{
            type:String,
            required:true,
            trim:true,
        },
        time:{
            type:String,
            required:true,
        },
        employee:{
            type:String,
            default:"",
        },

    },
    {timestamps:true},
);
const Shift=mongoose.model("Shift",shiftShema)
export default Shift;
