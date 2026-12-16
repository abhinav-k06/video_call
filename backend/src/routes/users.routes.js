// import { Router } from "express";
// import { addToHistory, getUserHistory, login, register } from "../controllers/user.controller.js";



// const router = Router();

// router.route("/login").post(login)
// router.route("/register").post(register)
// router.route("/add_to_activity").post(addToHistory)
// router.route("/get_all_activity").get(getUserHistory)

// export default router;

import express from "express";
import {
  register,
  login,
  getUserHistory,
  addToHistory
} from "../controllers/user.controller.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/history", getUserHistory);
router.post("/history", addToHistory);

export default router;
