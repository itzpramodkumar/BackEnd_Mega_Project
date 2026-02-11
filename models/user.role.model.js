import mongoose from "mongoose";
const roleSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        unique:true,
        trim:trim,
    },
    Permissions:{
    dashboard:{type:Boolean,default:false},
      sales: { type: Boolean, default: false },
      fuel: { type: Boolean, default: false },
      reports: { type: Boolean, default: false },
      billing: { type: Boolean, default: false },
      payments: { type: Boolean, default: false },
      employees: { type: Boolean, default: false },
      settings: { type: Boolean, default: false },
    },
},
{
    timestamps:true,
}
)
const UserRole=mongoose.model("UserRole",roleSchema);
export default UserRole;