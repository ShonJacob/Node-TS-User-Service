import { Router } from "express";
import { sendEmailForCreateUser } from "../controllers/serviceController";

const router = Router();

router.post("/sendEmailForCreateUser", sendEmailForCreateUser);

export default router;
