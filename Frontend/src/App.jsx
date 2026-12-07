import { BrowserRouter,Navigate,Route,Routes } from "react-router";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import SellerDashboardPage from "./pages/SellerDashboardPage.jsx";
import CreateProductPage from "./pages/CreateProductPage.jsx";
import RequireSeller from "./components/RequireSeller.jsx";
import StorePage from "./pages/StorePage.jsx";
import ProductDetailPage from "./pages/ProductDetailPage.jsx";
import CartPage from "./pages/CartPage.jsx";

function App(){
  return(
    // BrowserRouter URL ke hisaab se React Page dikhana hai 
    <BrowserRouter>
    <Routes>
      <Route path="/login" element={<LoginPage/>}></Route>
      <Route path="/register" element={<RegisterPage/>}></Route>
      {/* Seller ka naya product form dikhata hai. */}
<Route path="/seller/create-product" element={
  <RequireSeller>
    <CreateProductPage/>
  </RequireSeller>
}
/>
      
      
<Route path="/seller/dashboard" element={
  <RequireSeller>
    <SellerDashboardPage/>
  </RequireSeller>
}
/>
<Route path="/" element={<StorePage />} />
<Route path="/products/:productId" element={<ProductDetailPage />} />
   <Route path="/cart" element={<CartPage />} />
   <Route path="*" element={<Navigate to="/login" replace />}></Route>
    </Routes>
    </BrowserRouter>
  );
}
export default  App;
