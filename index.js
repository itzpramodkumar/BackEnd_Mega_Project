import express from "express";
import dotenv from "dotenv"
import connectDb from "./config/db.js";
import app from "./app.js";
import router from "./routes/auth.routes.js";
import Bill from "./routes/billingSetting.routes.js";
import Business from "./routes/businessSetting.routes.js"
import customer from "./routes/customer.routes.js";
import cors from "cors";
import employee from "./routes/employee.routes.js";
import exp from "./routes/expense.routes.js";
import shift from "./routes/shift.routes.js";
import sup from "./routes/supplier.routes.js";
import dsales from "./routes/dailySale.routes.js";
dotenv.config ()  
let port=process.env.PORT 
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
  origin: "http://localhost:5173", 
  credentials: true,
})); 
app.use("/api/auth", router);
app.use("/api/auth", Bill);
app.use("/api/auth", Business)
app.use("/api/customers", customer)
app.use("/api/employee",employee)
app.use("/api/exp",exp)
app.use("/api/shift",shift)
app.use("/api/sup",sup)
app.use("/api/dsales",dsales)
app.listen(port,() =>{
    connectDb()
    console.log(`server is started at ${port}`);

})