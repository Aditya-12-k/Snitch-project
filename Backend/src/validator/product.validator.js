import {body, validationResult} from "express-validator";

// return validation error before the controller recevies invalid in input
 function validateRequest(req,res,next){
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        // dont echo submitted in the error response
        const safeErrors = errors.array().map(({path,msg})=>({
            field:path,
            message:msg,
        }));
        return res.status(400).json({
            success:false,
            message:"Validation error",
            errors:safeErrors,
        });
    }
    return next();
 }
 // validate product fiels before creating a product 
 export const createProductValidator = [
    body("title").trim().notEmpty().withMessage("Title is required"),
    body("description")
    .trim().notEmpty().withMessage("Description required"),
    body("priceAmount").isFloat({min:0}).withMessage("price amount must be a non-negative number"),
    body("priceCurrency").optional().isIn(["USD","EUR","GBP","JPY","INR"]),
    validateRequest,
 ];
