import { BrowserRouter, Route, Routes } from "react-router-dom"
import UserLayout from "./Component/Layout/UserLayout"
import Home from "./Pages/Home"
import { Toaster } from "sonner"
import Login from "./Pages/Login"
import Register from "./Pages/Register"
import Profile from "./Pages/Profile"
import COllectionPage from "./Pages/COllectionPage"
import ProductDetal from "./Component/Products/ProductDetal"
import CheckOut from "./Component/Cart/CheckOut"
import OrderDetailsPage from "./Pages/OrderDetailsPage"
import MyorderPage from "./Pages/MyorderPage"
import AdminLayout from "./Component/Admin/AdminLayout"
import AdminHomePage from "./Pages/AdminHomePage"
import UserMAnagement from "./Component/Admin/UserMAnagement"
import ProductManagement from "./Component/Admin/ProductManagement"
import OrderManagement from "./Component/Admin/OrderManagement"


function App() {

  return (
    <>
    <BrowserRouter>
    <Toaster position="top-right"/> 
    {/* toaster for notification added to  cart not added likethis  */}
      <Routes>
        <Route path="/" element={<UserLayout />}>
          <Route index element={<Home />} />
          <Route path="login" element={<Login/>}/>
          <Route path="register" element={<Register/>}/>
          <Route path="profile" element={<Profile/>}/>
          <Route path="collections/:collection" element={<COllectionPage/>}/>
          <Route path="product/:id" element={<ProductDetal/>}/>
          <Route path="checkout" element={<CheckOut/>}/>
          <Route path="order/:id" element={<OrderDetailsPage/>}/>
          <Route path="my-orders" element={<MyorderPage/>}/>
        </Route>
        <Route path="/admin" element={<AdminLayout/>}>
        <Route index element={<AdminHomePage/>}/>
<Route path="users" element={<UserMAnagement/>}/>
<Route path="products"element={<ProductManagement/>}/>
<Route path="orders"element={<OrderManagement/>}/>
        </Route>
        </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
