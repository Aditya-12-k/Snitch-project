import { Router } from "express";
import { addToCart,getCart,incrementCartItemQuantity } from "../controllers/cart.controller.js";
import { authenticateUser } from "../middleware/auth.middleware.js";
import { validateAddToCart,validateIncrementCartItemQuantity } from "../validator/cart.validator.js";

const router = Router()

// login aur input validation ke baad hi cart mein itme add karo
router.post(
    "/add/:productId/:variantId",
    authenticateUser,
    validateAddToCart,
    addToCart
);
// sirf login user ko uska cart dikhana hai 
router.get("/",authenticateUser,getCart);
//login user hi apne cart item ki quantity badha sakta hai 
router.patch(
    "/quantity/increment/:productId/:variantId",
    authenticateUser,
    validateIncrementCartItemQuantity,
    incrementCartItemQuantity
);
export default router;