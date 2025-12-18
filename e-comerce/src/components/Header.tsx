import CartBoad from "./CartBoad";
const isHeader: boolean = true;
export type myProps = {
  totalPriceForAll: number;
  totalCartItems: number;
};
const Header = ({ totalPriceForAll, totalCartItems }: myProps) => {
  return (
    <header className="flex justify-between pb-6 flex-row flex-wrap">
      <div className="text-2xl min-[450px]:text-4xl  font-bold uppercase font-mono mt-2 ml-4">
        Suhaya store
      </div>
      <CartBoad
        isHeader={isHeader}
        totalPriceForAll={totalPriceForAll}
        totalCartItems={totalCartItems}
      />
      <hr className="border-b-2 w-full border-b-blue-700 mt-4" />
    </header>
  );
};

export default Header;
