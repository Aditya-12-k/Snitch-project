import mongoose from "mongoose";
// keep price fields together wherever a product price is stored
const priceSchema = new mongoose.Schema({
    // store the numeric price and reject negative amounts
    amount:{
        type:Number,
        required:true,
        min:0,
    },
    // Restrict prices to supported curreincies; default to inr
    currency:{
        type:String,
        enum:["USD","EUR","GBP","JPY","INR"],
        default:"INR",
    },

}, {
    // embedded prices dont't need their own MONGODB ID or version field
    _id:false,
    versionKey:false,
});
export default  priceSchema;