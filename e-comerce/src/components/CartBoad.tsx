import HeaderBtn from "./HeaderBtn";

type isheader = {
  isHeader: boolean;
  totalPriceForAll: number;
  totalCartItems: number;
};

const CartBoad = ({ isHeader, totalPriceForAll, totalCartItems }: isheader) => {
  return (
    <ul className="pr-4 max-[450px]:w-full max-[450px]:text-right">
      <li className="font-bold">total products: {totalCartItems || 0}</li>
      <li className="font-bold">
        total price: {totalPriceForAll.toFixed(2)} $
      </li>
      {isHeader && <HeaderBtn />}
    </ul>
  );
};

export default CartBoad;
