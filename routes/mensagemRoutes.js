import { Router } from "express";

import {
    status,
    sobre,
    getMensagens,
    getMensagemPorId,
    getTotalMensagens,
    postMensagem
} from "../controllers/mensagemController.js";

const router = Router();

router.get("/status", status);
router.get("/sobre", sobre);
router.get("/mensagens", getMensagens);
router.get("/mensagens/:id", getMensagemPorId);
router.get("/total-mensagens", getTotalMensagens);

router.post("/mensagens", postMensagem);

export default router;