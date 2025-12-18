import CartBoad from "./CartBoad";
import { myProps } from "./Header";

const isheader: boolean = false;
const Footer = ({ totalPriceForAll, totalCartItems }: myProps) => {
  return (
    <footer className="">
      <hr className="border-t-2 w-full border-blue-700 mt-4" />
      <CartBoad
        totalPriceForAll={totalPriceForAll}
        isHeader={isheader}
        totalCartItems={totalCartItems}
      />
      <h3 className="text-center p-2 font-bold">
        {" "}
        Copyright &copy; SUHAYA THE DEV
      </h3>
    </footer>
  );
};

export default Footer;
