import Cart from "../models/cart.model.js";
import Product from "../models/product.model.js";

// Login user ke cart mein product ka variant add karo.
export const addToCart = async (req, res) => {
  const { productId, variantId } = req.params;
  const quantity = req.body.quantity ?? 1;

  // Product ke saath requested variant bhi dhoondo.
  const product = await Product.findOne({
    _id: productId,
    "variants._id": variantId,
  });

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product or variant not found",
    });
  }

  // Product ke andar se wahi variant nikalo.
  const variant = product.variants.id(variantId);
  const cart = (await Cart.findOne({ user: req.user._id })) ||
    new Cart({ user: req.user._id, items: [] });

  // Check karo ki yahi product-variant pehle cart mein hai ya nahi.
  const cartItem = cart.items.find(
    (item) =>
      item.product.toString() === productId &&
      item.variant.toString() === variantId
  );

  const newQuantity = (cartItem?.quantity ?? 0) + quantity;

  // Stock se zyada quantity cart mein add nahi honi chahiye.
  if (newQuantity > variant.stock) {
    return res.status(400).json({
      success: false,
      message: `Only ${variant.stock} items left in stock`,
    });
  }

  if (cartItem) {
    // Existing item ho toh uski quantity badhao.
    cartItem.quantity = newQuantity;
  } else {
    // Variant ki apni price ho toh wahi lo, warna product ki price use karo.
    const price = variant.price ?? product.price;

    cart.items.push({
      product: product._id,
      variant: variant._id,
      quantity,
      price: {
        amount: price.amount,
        currency: price.currency,
      },
    });
  }

  await cart.save();

  return res.status(200).json({
    success: true,
    message: "Product added to cart successfully",
    cart,
  });
};

// login user ka cart aur uske product details fetch karo 
export const getCart = async(req,res)=>{
    let cart = await Cart.findOne({user:req.user._id}).populate({
        path:"items.product",
        select:"title description images price variants",
    });

    // User kka cart nhi hai toh khali cart create karke return karo
    if(!cart){
        cart = await Cart.create({
            user:req.user._id,
            items:[],
      });
    }
    return res.status(200).json({
        success:true,
        message:"Cart fetched successfully",
        cart,
    });
};

// login user ke cart itme ki quantity 1 se badhao
export const incrementCartItemQuantity = async(req,res)=>{
  const {productId,variantId} = req.params;
  // product aur uska variant dhudho 
  const product = await Product.findOne({
    _id:productId,
    "variants._id":variantId,
  });
  if(!product){
    return res.status(404).json({
      success:false,
      message:"Product or variant not found",
    });
  }
  const variant = product.variants.id(variantId);
  const cart = await  Cart.findOne({user:req.user._id});
  if(!cart){
    return res.status(404).json({
      success:false,
      message:"Cart not found",
    });
  }
  // Cart mein isi product aur variant ko dhudho.
  const cartItem = cart.items.find(
    (item)=>
      item.product.toString()===productId &&
    item.variant.toString()===variantId

  );
  if(!cartItem){
    return res.status(404).json({
      success:false,
      message:"Cart item not found",
    });
  }
  // stock se zyada quantity nhi hone do 
  if(cartItem.quantity + 1 > variant.stock){
    return res.status(400).json({
      success:false,
      message:`Only ${variant.stock} items left in stock`,
    });
  }
  cartItem.quantity += 1;
  await cart.save();
  return res.status(200).json({

    success:true,
    message:"Cart item quantity incremented successfully",
    cart,
  });
};