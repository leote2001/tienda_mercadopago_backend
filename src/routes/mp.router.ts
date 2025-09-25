import { MPController } from "../controllers/MPController";
import { Router } from "express";
export const router = Router();
router.get("/success", MPController.success);
router.get("/failure", MPController.failure);
router.get("/pending", MPController.pending);
router.post("/create_preference", MPController.createPreference);
router.post("/mercadopago/webhook", MPController.webhook);