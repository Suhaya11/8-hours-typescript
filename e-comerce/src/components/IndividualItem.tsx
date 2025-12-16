type myProps = {
  product: {
    name: string;
    path: string;
    price: number;
    status: string;
    description: string;
    isInTheCart?: boolean;
  };
  index: number;
};

const IndividualItem = ({ product, index }: myProps) => {
  return (
    <div
      key={index}
      className="m-2 my-2 mx-auto h-fit  
           max-[400px]:grid max-[400px]:justify-center sm:w-fit  min-[600px]:w-1/3  "
    >
      <h4 className="pl-16 font-bold">{product.name}</h4>
      <img
        className="rounded-2xl w-60 h-50 max-[540px]:w-90 my-0 mx-auto"
        src={product.path}
        alt={product.name}
      />
      <h4
        className="w-40 text-left my-2
      mx-auto max-[540px]:w-9/12"
      >
        {product.description}
      </h4>
      <br />
      <div className="flex justify-around mt-6">
        <h3 className="pl-10 ">
          {product.price}${" "}
          {!product.isInTheCart && <span> ➡ item in the cart ✔</span>}
        </h3>
        <button className="bg-gray-700 hover:bg-gray-400 p-2 rounded-2xl text-white font-bold">
          Add to cart
        </button>
      </div>
    </div>
  );
};

export default IndividualItem;
