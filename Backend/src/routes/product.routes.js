import {Router} from "express";
import multer from "multer";
import { createProduct } from "../controllers/product.controller.js";
import { authenticateUser,authorizeSeller } from "../middleware/auth.middleware.js";
import { createProductValidator } from "../validator/product.validator.js";
const router = Router()

// keep uploaded files in memory so imageKit can receive their buffers 
const upload = multer({
    storage:multer.memoryStorage(),
    limits:{
        fileSize:5*1024*1024,
    },
});
//Authenticate and check seller role before accepting product images
router.post(
    "/",
    authenticateUser,
    authorizeSeller,
    upload.array("images",7),
    createProductValidator,
    createProduct
);
export default  router;