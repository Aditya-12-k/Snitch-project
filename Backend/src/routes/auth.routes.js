import {Router} from "express";
import{
    validateLoginUser,
    validateRegisterUser,
} from "../validator/auth.validator.js";
import {getMe,login,register} from "../controllers/auth.controller.js";
//require valid login cookie before allowing access to /me
import { authenticateUser } from "../middleware/auth.middleware.js";
const router = Router()
// validate input before passing registration to tis controller
router.post("/register",validateRegisterUser,register);

// Validate credentials before the login controller checks them
router.post("/login",validateLoginUser,login);
router.get("/me",authenticateUser,getMe);
export default router;