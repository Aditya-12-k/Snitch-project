import {body,param,validationResult} from "express-validator";

// validation error ho toh controller ko aage mat chalne do
function validateRequest(req,res,next){
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        // sirf field aur message bhejo submitted values nhi.
        const safeErrors = errors.array().map(({path,msg})=>({
            field:path,
            message:msg,
        }));
        return res.status(400).json({
            success:false,
        errors:safeErrors,
        });
    }
    return next();
}

export const validateAddToCart = [
    param("productId").isMongoId().withMessage("Invalid product Id"),
    param("variantId").isMongoId().withMessage("invalid variant Id"),
    body("quantity")
    .optional()
    .isInt({min:1})
    .withMessage("Quantity kam se kam 1 honi chahiye")
    .toInt(),
    validateRequest,
];

// increment route ke dono IDs valid MongoDB Ids hain ya nhi check karo
export const validateIncrementCartItemQuantity = [
    param("productId").isMongoId().withMessage("Invalid product ID"),
    param("variantId").isMongoId().withMessage("Invalid variant ID"),
    validateRequest,
];