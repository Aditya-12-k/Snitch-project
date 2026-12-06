import mongoose from "mongoose";
import priceSchema from "./price.schema.js";


// Cart ko us user se link karo, aur uske items store karo
const cartSchema = new mongoose.Schema(
    {
        user:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true,
            unique:true,
        },
        items:[
            {
                // batata hai ki cart mein kaunsa product hai 
                product:{
                    type:mongoose.Schema.Types.ObjectId,
                    ref:"Product",
                    required:true,
                },
                // product ke andar wale specific variant ko identify karta hai 
                variant:{
                    type:mongoose.Schema.Types.ObjectId,
                    required:true,
                },
                //Quantity kam se kam 1 honi chahyie.
                quantity:{
                    type:Number,
                    required:true,
                    default:1,
                    min:1,
                },
                // Add karte waqt price ka snapshot save hota hai 
                price:{
                    type:priceSchema,
                    required:true,
                },
            }
        ]
},{
    timestamps:true,
}
);
// har user ka cart database mein ek hi document hoga
const Cart = mongoose.model("Cart",cartSchema);
export default Cart;