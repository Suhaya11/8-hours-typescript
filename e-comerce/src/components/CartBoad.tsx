type isheader = {
  isHeader: boolean;
};

const CartBoad = ({ isHeader }: isheader) => {
  return (
    <ul className="pr-4 max-[450px]:w-full max-[450px]:text-right">
      <li className="font-bold">total products:10</li>
      <li className="font-bold">total price: 100$</li>
      {isHeader && (
        <button className="btn bg-violet-600 text-white font-bold p-2 rounded-2xl">
          view products
        </button>
      )}
    </ul>
  );
};

export default CartBoad;
