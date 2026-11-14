import { Router } from 'express';
import { passportAuth } from '../middlewares/passport.middleware.js';

import { SessionsController } from '../controllers/sessions.controller.js';

const router = Router();

router.post('/register',passportAuth("register"), SessionsController.register);
router.post('/login',passportAuth("login"), SessionsController.login)
router.get("/current", passportAuth("current"), SessionsController.current)
router.post("/logout", SessionsController.logout)

export default router;
