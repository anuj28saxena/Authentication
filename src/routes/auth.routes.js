
import { Router } from 'express';
import * as authController from '../controllers/auth.controller.js';

const authRouter = Router();



authRouter.post('/register', authController.register);

// GET /api/auth/get-me


authRouter.post('/login', authController.login);


authRouter.get('/get-me', authController.getMe);

// GET /api/auth/get-me

authRouter.get('/refresh-token', authController.refreshToken);


authRouter.get('/logout', authController.logout);


authRouter.get('/logout-all', authController.logoutAll);

// verify email

authRouter.get('/verify-email', authController.verifyEmail);


export default authRouter;