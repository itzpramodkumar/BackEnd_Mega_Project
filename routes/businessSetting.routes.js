import express from "express"
import { getBusinessSetting, saveBusinessSetting } from "../controllers/businessSetting.controller.js"
const Business=express.Router()
Business.post("/saveBusinessSetting",saveBusinessSetting);
Business.get("/getBusinessSetting",getBusinessSetting);
export default Business;
