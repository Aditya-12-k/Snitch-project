import axios from "axios";

// Product requests vite proxy ke through backend tak jayegi.
const productApi = axios.create({
    baseURL:"/api/products",
    withCredentials:true,
});

//login seller ke apne products fetch karo
export async function getSellerProducts(){
    const response = await productApi.get("/seller");
    return response.data;
}
// naya product aur uski optional images backend ko bhejo
export async function createProduct(productFormData){
    const response = await productApi.post("/",productFormData);
    return response.data;
}
// store ke saare products public API se fetch karo.
export async function getAllProducts(){
    const response = await productApi.get("/");
    return response.data;

}

// Ek product ki poori details uski ID se fetch karo.
export async function getProductDetails(productId){
    const response = await productApi.get(`/detail/${productId}`);
    return response.data;
}