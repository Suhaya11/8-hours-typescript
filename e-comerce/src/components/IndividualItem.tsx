import { useState } from "react";

import { cartProps, myArrayType, myItemType } from "./Home";

type myProps = {
  product: myItemType;
  index: number;
  cartItems: myArrayType | null;
  AddToCart(item: myItemType): void;
};

const IndividualItem = ({
  product,
  index,
  AddToCart,
  cartItems,
}: cartProps & myProps) => {
  // checking if the item is already in the cart
  const checking = (item: myItemType) => {
    if (cartItems?.find((i) => i.title === item.title)) {
      item.isInTheCart = true;
    } else {
      AddToCart(item);
    }
  };
  const [buttonText, setButtonText] = useState("Add to cart");
  return (
    <div
      key={index}
      className="m-2 my-2 mx-auto h-fit  
           max-[400px]:grid max-[400px]:justify-center sm:w-fit  min-[600px]:max-w-5/12  max-[562px]:w-10/12"
    >
      <h4 className="pl-16 font-bold">{product.title}</h4>
      <img
        className="rounded-2xl w-60 h-50 max-[540px]:w-90 my-0 mx-auto max-[562px]:w-10/12"
        src={product.image}
        alt={product.title}
      />
      <h4
        className="w-40 text-left my-2
      mx-auto max-[540px]:w-9/12 text-xs max-[562px]:text-lg"
      >
        {product.description.split(".").slice(0).join("")}
      </h4>
      <br />
      <div className="flex justify-around mt-6">
        <h3 className="pl-10 ">
          {product.price}${" "}
          {product.isInTheCart && (
            <span className="font-light text-xs"> ➡ Added to cart ✔</span>
          )}
        </h3>
        <button
          className="bg-gray-700 max-md:text-xs hover:bg-gray-400 p-2 rounded-2xl text-white font-bold"
          onClick={function () {
            checking(product);
            setButtonText("Added ✔");
          }}
        >
          {product.isInTheCart ? "Added ✔" : buttonText}
        </button>
      </div>
    </div>
  );
};

export default IndividualItem;
