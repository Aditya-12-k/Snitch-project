import {Router} from "express";
import multer from "multer";

import { authenticateUser,authorizeSeller } from "../middleware/auth.middleware.js";
import { createProductValidator } from "../validator/product.validator.js";
import {
  addProductVariant,
  createProduct,
  getAllProducts,
  getProductDetails,
  getSellerProducts,
} from "../controllers/product.controller.js";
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
// let anyone browse products without authentication
router.get("/",getAllProducts);

// let anyone view a single product without authentication 
router.get("/detail/:id",getProductDetails);
// only the signed in seller can view their own products
router.get("/seller",authenticateUser,authorizeSeller,getSellerProducts);
//sirf seller apne product mein variant add kar sakta hai
router.post(
    "/:productId/variants",
    authenticateUser,
    authorizeSeller,
    upload.array("images",7),
    addProductVariant
);
export default  router;