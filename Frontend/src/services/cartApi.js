import axios from "axios";
//Cart request ko backend bhejo aur login cookie saath rakho.
const cartApi = axios.create({
    baseURL:"/api/cart",
    withCredentials:true,
});

// product ka selected variant user ke cart mein add karo.
export async function addItemToCart(productId,variantId,quantity=1){
    const response = await cartApi.post(
        `/add/${productId}/${variantId}`,
        {quantity}
    );
    return response.data;
}

// Login user ka cart backend se fetch karo
export async function getCart(){
    const response = await cartApi.get("/");
    return response.data;
}
// Cart ke ek product-variant ki quantity 1 se badhao.
export async function incrementCartItem(productId, variantId) {
  const response = await cartApi.patch(
    `/quantity/increment/${productId}/${variantId}`
  );

  return response.data;
}