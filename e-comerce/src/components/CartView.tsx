import { myArrayType } from "./Home";
import useFetch from "./Hooks/useFetch";

const CartView = () => {
  const { data } = useFetch("http://localhost:3000/products");
  //   const { data, error } = useFetch("https://fakestoreapi.com/products");
  console.log(typeof data as unknown as object[]);
  const dataArry: myArrayType = data as unknown as myArrayType;
  return (
    <div className="p-4">
      {dataArry?.map((product, index) => {
        product.status = "in cart";
        return (
          <div
            key={index}
            className="max-md:justify-center flex flex-row flex-wrap justify-between max-[540px]:justify-start gap-4"
          >
            <div className="flex gap-4 mb-4 w-fit max-md:w-full  max-md:max-w-5/12 w-fit min-md:max-w-4/12">
              <img
                loading="lazy"
                className="w-40 pl-2"
                src={product.path}
                alt={product.name}
              />
              <h3 className="font-bold">{product.name}</h3>
              <span>
                {product.description.split(" ").length < 20
                  ? product.description
                  : product.description.split(" ").slice(0, 17).join(" ") +
                    "...."}
              </span>
            </div>
            <div className="flex max-md:max-w-full min-md:w-6/12  max-md:justify-end justify-between  w-100 min-md:pt-10 max-md:pb-10 justify-self-end ">
              <h4>Price: {product.price}$</h4>
              <select className="h-10 border-2 outline-0  border-gray-400 w-13">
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
              <h3>Totol : {product.price * 2} $</h3>
              <h1 className="bg-amber-700 h-10 p-3 mr-10 text-white hover:bg-amber-800 font-bold ml-6">
                X
              </h1>
            </div>
          </div>
        );
      })}
      <button className="bg-gray-800 hover:bg-gray-600 text-white p-2 ml-10">
        Place order now
      </button>
    </div>
  );
};

export default CartView;
