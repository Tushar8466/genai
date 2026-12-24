const { Router } = require("express")
const authController = require("../controllers/auth.controller")
const authMiddleware = require("../middlewares/auth.middleware")

const authRouter = Router();

authRouter.post("/register" , authController.regsiterUserController)

authRouter.post("/login" , authController.loginUserController)

authRouter.get("/logout" , authController.logoutUserContoller)

authRouter.get("/get-me" , authMiddleware.authUser , authController.getMeController)

module.exports = authRouter;