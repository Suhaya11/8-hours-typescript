import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./components/Home";
import { myArrayType, myItemType } from "./components/Home";
import { useEffect, useState } from "react";
import CartView from "./components/CartView";
import The404 from "./components/The404";
const App = () => {
  // const localStorageCart = localStorage.getItem("cart");
  const [cartItems, setCartItems] = useState<myArrayType>([]);

  // const tempArray: myArrayType = JSON.parse(localStorageCart as string)
  // ? [...JSON.parse(localStorageCart as string)]
  // : [];
  useEffect(() => {
    const items = localStorage.getItem("cart");
    if (items) setCartItems(JSON.parse(items));
  }, []);

  const AddToCart = (item: myItemType, quantity: number = 1): void => {
    if (cartItems.find((i) => i.title === item.title)) return;
    else {
      const newitem = {
        ...item,
        quantity: quantity,
        status: "In the Cart",
        totalPrice: item.price * quantity,
        isInTheCart: true,
        //       .quantity : quantity,
        // status :"In cart"
        //   item.totalPrice : item.price * quantity
        // item.isInTheCart :true
      };
      setCartItems((cartItems) => {
        const update = [newitem, ...cartItems];
        localStorage.setItem("cart", JSON.stringify(update));
        return update;
      });
    }
  };

  const myRoutes = createBrowserRouter([
    {
      path: "/",
      element: <Layout cartItems={cartItems}></Layout>,
      children: [
        {
          index: true,
          element: <Home AddToCart={AddToCart} cartItems={cartItems}></Home>,
        },
        {
          path: "/cart",
          element: (
            <CartView
              AddToCart={AddToCart}
              cartItems={cartItems}
              setCartItems={setCartItems}
            ></CartView>
          ),
        },
        {
          path: "*",
          element: <The404 />,
        },
      ],
    },
  ]);
  return <RouterProvider router={myRoutes}></RouterProvider>;
};

export default App;
