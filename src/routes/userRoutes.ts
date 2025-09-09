import { Router } from "express";
import {
  createUser,
  getUsers,
  getUserById,
  deleteUser,
} from "../controllers/userController";

const router = Router();

router.post("/createUser", createUser);
router.get("/getUsers", getUsers);
router.get("/getUser/:id", getUserById);
router.delete("/deleteUser/:id", deleteUser);

export default router;
