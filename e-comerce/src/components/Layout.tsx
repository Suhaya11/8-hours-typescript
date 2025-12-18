import Footer from "./Footer";
import Header from "./Header";
import { myArrayType } from "./Home";
import { Outlet } from "react-router";
type myLayoutProps = {
  cartItems: myArrayType;
};
const Layout = ({ cartItems }: myLayoutProps) => {
  const totalPriceForAll = cartItems?.reduce(
    (acc, item) => acc + (item.totalPrice || 0),
    0
  );
  const totalItems = cartItems?.length;
  return (
    <div>
      <Header totalPriceForAll={totalPriceForAll} totalCartItems={totalItems} />{" "}
      {/* <Routes>
        <Route
          path="/"
          element={<Home AddToCart={AddToCart} cartItems={cartItems} />}
        ></Route>
        <Route
          path="/cart"
          element={
            <CartView
              AddToCart={AddToCart}
              cartItems={cartItems}
              setCartItems={setCartItems}
            />
          }
        />
      </Routes> */}
      <main>
        <Outlet></Outlet>
      </main>
      <Footer totalPriceForAll={totalPriceForAll} totalCartItems={totalItems} />
    </div>
  );
};

export default Layout;
