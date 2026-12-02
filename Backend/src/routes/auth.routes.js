import {Router} from "express";
import{
    validateLoginUser,
    validateRegisterUser,
} from "../validator/auth.validator.js";
import {login,register} from "../controllers/auth.controller.js";

const router = Router()
// validate input before passing registration to tis controller
router.post("/register",validateRegisterUser,register);

// Validate credentials before the login controller checks them
router.post("/login",validateLoginUser,login);

export default router;