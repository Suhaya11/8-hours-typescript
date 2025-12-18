import { useState } from "react";
import HeaderBtn from "./HeaderBtn";
import { myArrayType, myItemType } from "./Home";
import LoadingData from "./LoadingData";
// import useFetch from "./Hooks/useFetch";
interface comingProps {
  AddToCart(item: myItemType, quantity: number): void;
  cartItems: myArrayType;
  setCartItems: React.Dispatch<React.SetStateAction<myArrayType>>;
}

//   //   const { data } = useFetch("http://localhost:3000/products");
// const data: string | null = JSON.parse(localStorage.getItem("cart")!);
//   //   const { data, error } = useFetch("https://fakestoreapi.com/products");
//   console.log(typeof data as unknown as object[]);
// const dataArry: myArrayType = data as unknown as myArrayType;
//   const changeQuantity = (item: myItemType, quantity: string) => {
//     dataArry.map((product) => {
//       if (product.title === item.title) {
//         product.quantity = Number(quantity);
//       }
//     });
//   };
const CartView = ({ cartItems, setCartItems }: comingProps) => {
  const updateCartQuntity = (item: myItemType, qty: number) => {
    const updatedCart: myArrayType = cartItems?.map((product) => {
      if (product.title === item.title)
        return { ...product, quantity: qty, totalPrice: product.price * qty };
      return product;
    });
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    console.log("updated card is :" + updatedCart);

    // [
    //       ...dataArry.filter((a) => a.title !== item.title),
    //       { ...item, quantity: qty, totalPrice: item.price * qty },
    //     ]
  };
  const deleteItem = (item: myItemType) => {
    const choosed: myArrayType = cartItems?.filter(
      (product) => product.title !== item.title
    );
    setCartItems(choosed);
    localStorage.setItem("cart", JSON.stringify(choosed));
    console.log("legit products are:" + choosed);
  };
  const [isLoading, setIsLoading] = useState(true);
  //   console.log(dataArry);
  const placeOrder = (): void => {
    if (
      confirm("do you really want to place order now ") &&
      confirm("your cart will now be empty ")
    ) {
      setCartItems([]);
      localStorage.removeItem("cart");
      alert("Thank you for visitin suhaya Store see you soon 😊");
    }
    setIsLoading(true);
  };
  setTimeout(() => {
    setIsLoading(false);
  }, 1000);

  if (isLoading) {
    return <LoadingData />;
  }
  return (
    <div className="p-4">
      {cartItems.length ? (
        cartItems?.map((product) => {
          product.status = "in cart";
          return (
            <div
              key={product.title}
              className="max-md:justify-center flex flex-row flex-wrap justify-between max-[540px]:justify-start gap-4"
            >
              <div className="flex gap-4 mb-4 max-md:w-full  max-md:max-w-5/12 w-fit md:max-w-4/12">
                <img
                  loading="lazy"
                  className="w-40 pl-2 max-h-40 rounded-2xl"
                  src={product.image}
                  alt={product.title}
                />
                <h3 className="font-bold">{product.title}</h3>
                <span>
                  {product.description.split(" ").length < 20
                    ? product.description
                    : product.description.split(" ").slice(0, 17).join(" ") +
                      "...."}
                </span>
              </div>
              <div className="flex max-md:max-w-full md:w-6/12  max-md:justify-end justify-between  w-100 md:pt-10 max-md:pb-10 justify-self-end ">
                <h4>Price: {product.price}$</h4>
                <select
                  value={product.quantity || 1}
                  onChange={(p) => {
                    updateCartQuntity(product, Number(p.target.value));
                  }}
                  className="h-10 border-2 outline-0  border-gray-400 w-13"
                >
                  {[
                    "1",
                    "2",
                    "3",
                    "4",
                    "5",
                    "6",
                    "7",
                    "8",
                    "9",
                    "10",
                    "11",
                    "12",
                    "13",
                    "14",
                    "15",
                    "16",
                    "17",
                    "18",
                    "19",
                    "20",
                  ].map((qty) => (
                    <option key={qty} value={qty}>
                      {qty}
                    </option>
                  ))}
                </select>
                <h3>Totol : {product.totalPrice || product.price} $</h3>
                <h1
                  onClick={() => deleteItem(product)}
                  className="bg-amber-700 cursor-pointer h-10 p-3 mr-10 text-white hover:bg-amber-800 font-bold ml-6"
                >
                  X
                </h1>
              </div>
            </div>
          );
        })
      ) : (
        <>
          <div className="min-h-90  flex  flex-row flex-wrap justify-center content-center">
            <h1 className=" h-10 my-auto mx-0 w-full text-center">
              CART IS EMPTY
            </h1>{" "}
            <h3 className=" h-10 my-auto mx-0 w-full text-center">
              <HeaderBtn />
            </h3>
          </div>
        </>
      )}
      {cartItems.length >= 1 && (
        <button
          className="bg-gray-800 hover:bg-gray-600 text-white p-2 ml-10"
          onClick={placeOrder}
        >
          Place order now
        </button>
      )}
    </div>
  );
};

export default CartView;
