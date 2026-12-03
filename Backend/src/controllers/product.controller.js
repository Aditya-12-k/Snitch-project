import Product from "../models/product.model.js";
import { uploadFile } from "../services/storage.service.js";

// upload product images, then save the product under the signed-in seller
export const createProduct = async (req,res)=>{
    const {title,description,priceAmount,priceCurrency} = req.body
    const seller = req.user;
    const files = req.files ?? [];
    //store uploaded image URLs in the produnct document
    const images = await Promise.all(
        files.map((file)=>
            uploadFile({
                buffer:file.buffer,
                fileName:file.originalname,
            })
        )
    );
    // the model validators and stores the product and its seller realtionship
    const product  = await Product.create({
        title,
        description,
        price:{
            amount:Number(priceAmount),
            currency:priceCurrency || "INR",
            
        },
        images,
        seller:seller._id,
    });
    return res.status(201).json({
        success:true,
        message:"Product created successfully",
        product,
    });
};