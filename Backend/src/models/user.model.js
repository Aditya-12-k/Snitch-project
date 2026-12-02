import mongoose from "mongoose";
import bcrypt from "bcryptjs"
const userSchema = new mongoose.Schema(
    {
        email:{
            type:String,
            required:true,
            unique:true,
            lowercase:true,
            trim:true
        },
        contact:{
            type:String,
            trim:true
        },
        password:{
            type:String,
            required:function (){
                return !this.googleId
            },
            minlength:6,
            select:false,
        },
        fullname:{
            type:String,
            required:true,
            trim:true,
            minlength:3,
        },
        role:{
            type:String,
            enum:["buyer","seller"],
            default:"buyer"
        },
        googleId:{
            type:String,
            unique:true,
            sparse:true,
        },

},{timestamps:true}
);
userSchema.pre("save",async function(){
    if(!this.isModified("password") || !this.password){
        return;
    }
    this.password = await bcrypt.hash(this.password,10);

});
userSchema.methods.comparePassword = async function (candidatePassword){
    if(!this.password){
        return false;
    }
    return bcrypt.compare(candidatePassword,this.password);
}
const User = mongoose.model("User",userSchema);
export default User;