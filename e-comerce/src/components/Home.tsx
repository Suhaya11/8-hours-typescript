import useFetch from "./Hooks/useFetch";
import IndividualItem from "./IndividualItem";
import LoadingData from "./LoadingData";
// import useFetch from "./Hooks/useFetch";

export type myItemType = {
  title: string;
  image: string;
  price: number;
  status: string;
  description: string;
  isInTheCart?: boolean;
  quantity?: number;
  totalPrice?: number;
};

export type myArrayType = myItemType[];

export interface cartProps {
  //   setCartItems: React.Dispatch<React.SetStateAction<myArrayType | null>>;
  cartItems: myArrayType | null;
  AddToCart(item: myItemType): void;
}

const Home = ({ AddToCart, cartItems }: cartProps) => {
  // const { data } = useFetch("http://localhost:3000/products");
  const { data, error } = useFetch("https://fakestoreapi.com/products");

  let myData: myArrayType = data as unknown as myArrayType;
  myData = myData?.map((item) => ({
    ...item,
    isInTheCart: cartItems?.some((cartItem) => cartItem.title === item.title),
  }));
  return (
    <div className="flex  flex-row flex-wrap my-0 mx-auto gap-4 max-[400px]:justify-start">
      {/* {myData?.map((p) => (
        <>{JSON.stringify(p) + ","}</>
      ))} */}
      {!myData || error ? (
        <LoadingData />
      ) : (
        myData?.map((product, index) => (
          <IndividualItem
            AddToCart={AddToCart}
            cartItems={cartItems}
            product={product}
            index={index}
          />
        ))
      )}
    </div>
  );
};

export default Home;
