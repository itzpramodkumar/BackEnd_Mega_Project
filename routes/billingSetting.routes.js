import express from "express";
import { getBillingSetting, saveBillingSetting } from "../controllers/billingSetting.controler.js";
const Bill=express.Router()
Bill.post("/saveBillingSetting",saveBillingSetting);
Bill.get("/getBillingSetting",getBillingSetting);
export default Bill ;