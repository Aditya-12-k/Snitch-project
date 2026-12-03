import mongoose from "mongoose";
import priceSchema from "./price.schema.js";

// define the product field and their validation rules.
const productSchema = new mongoose.Schema({
   // Identify and descirbe the product shown in the store
   title:{
    type:String,
    required:true,
    trim:true,
   },
   description:{
    type:String,
    required:true,
    trim:true,
   },
   // Link each product to the seller who created it.
   seller:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User",
    required:true,
   },
   // reuse thr price schema so currency and amount stay consistent
   price:{
    type:priceSchema,
    required:true,
   },
   // store uploaded product image URLs.
   images:[
    {
        url:{
            type:String,
            required:true,
        },
    },
   ],
   // Allow a product to have optinal varaitions such as size or colors
   variants:[
    {
        images:[
            {
                url:{
                    type:String,
                    required:true,
                },
            },
        ],
        stock:{
            type:Number,
            default:0,
            min:0,
        },
        attributes:{
            type:Map,
            of:String,
        },
        price:{
            type:priceSchema,
        },
    },
   ],
},{
    timestamps:true,
}
);
// Register the model so controller can query the product collection 
const Product = mongoose.model("Product",productSchema);
export default  Product;