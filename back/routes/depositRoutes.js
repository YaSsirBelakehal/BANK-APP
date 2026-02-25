import express from "express"
import {createDepositSession, verifyDeposit} from "../controllers/depositController.js"
import {protect} from "../middleware/authMiddleware.js"

const router = express.Router()

router.post("/create", protect, createDepositSession)
router.post("/verify", protect, verifyDeposit)

export default router