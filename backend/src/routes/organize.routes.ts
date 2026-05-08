import { Router } from "express";
import { OrganizeController } from "../controllers/organize.controller";

const router = Router();
const controller = new OrganizeController();

router.post("/organize", controller.organize);

export default router;
