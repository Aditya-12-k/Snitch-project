import Product from "../models/product.model.js";
import { uploadFile } from "../services/storage.service.js";
import mongoose from "mongoose";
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
// fetch all products for the public catlog
export const getAllProducts = async (req,res)=>{
    const products = await Product.find();
    return res.status(200).json({
        success:true,
        message:"Products fetched successfully",
        products,
    });
}

//fetch one product using its mongoDB ID 
export const getProductDetails = async (req,res)=>{
    const {id} = req.params;
    
    // Reject malformed IDs instead of letting MONGOdb raise a cast error
    if(!mongoose.isValidObjectId(id)){
        return res.status(400).json({
            success:false,
            message:"Invalid product ID",

        });
    }
    const product = await Product.findById(id);
    // Return 404 when the ID is valid but no product exist 
    if(!product){
        return res.status(404).json({
            success:false,
            message:"Product not Found",
        });
    }

    return res.status(200).json({
        success:true,
        message:"Product details fetched successfully",
        product,
    });
};

// fetch only products owned by the authenticated seller.
export const getSellerProducts = async (req,res)=>{
    const products = await Product.find({seller:req.user._id});
    return res.status(200).json({
        success:true,
        message:"Seller products fetched successfully",
        products,
    });
};

// Add a variant to a product owned by the signed in seller
export const addProductVariant = async(req,res)=>{
    const {productId} = req.params;
    // Reject malformed IDs before querying MONGODb.
    if(!mongoose.isValidObjectId(productId)){
        return res.status(400).json({
            success:false,
            message:"Invalid Product Id",

        });
    }
    // Match both product ID and seller Id to prevent editing another seller products
     const product = await Product.findOne({
        _id:productId,
        seller:req.user._id,
     });
     // don't reveal whether another seller owns a product with this id
     if(!product){
        return res.status(404).json({
            success:false,
            message:"Product not found",
        });
     }
     const files = req.files ?? [];
     const images = await Promise.all(
        files.map((file)=>
            uploadFile({
                buffer:file.buffer,
                fileName:file.originalname,
            }))
     );
     // multipart form data sends attributes as a json String
     let attributes; 
     try{
        attributes = JSON.parse(req.body.attributes || "{}");
     }catch{
        return res.status(400).json({
            success:false,
            message:"Attributes must be valid json",
        })
     }
     // Attributes object hone chahiye aur unki values strings honi chahiye.
     if (
       typeof attributes !== "object" ||
       attributes === null ||
       Array.isArray(attributes) ||
       Object.values(attributes).some((value) => typeof value !== "string")
     ) {
       return res.status(400).json({
         success: false,
         message: "Attributes must be an object with string values",
       });
     }

     // Stock ko number mein badlo; field na aaye toh 0 rakho.
     const stock = req.body.stock === undefined ? 0 : Number(req.body.stock);

     // Invalid ya negative stock ko reject karo.
     if (!Number.isFinite(stock) || stock < 0) {
       return res.status(400).json({
         success: false,
         message: "Stock must be a non-negative number",
       });
     }

     // Naye variant ke liye images, stock aur attributes rakho.
     const variant = { images, stock, attributes };

     // Price tabhi add karo jab request mein priceAmount diya gaya ho.
     if (req.body.priceAmount !== undefined) {
       const amount = Number(req.body.priceAmount);
       const currency = req.body.priceCurrency || product.price.currency;
       const allowedCurrencies = ["USD", "EUR", "GBP", "JPY", "INR"];

       // Invalid amount ya currency ko reject karo.
       if (
         !Number.isFinite(amount) ||
         amount < 0 ||
         !allowedCurrencies.includes(currency)
       ) {
         return res.status(400).json({
           success: false,
           message: "Variant price or currency is invalid",
         });
       }

       variant.price = { amount, currency };
     }

     // Variant ko product ke variants array mein add karke save karo.
     product.variants.push(variant);
     await product.save();

     return res.status(201).json({
       success: true,
       message: "Product variant added successfully",
       product,
     });
   };