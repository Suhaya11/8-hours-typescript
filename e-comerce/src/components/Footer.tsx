import CartBoad from "./CartBoad";
const isheader: boolean = false;
const Footer = () => {
  return (
    <footer className="">
      <hr className="border-t-2 w-full border-blue-700 mt-4" />
      <CartBoad isHeader={isheader} />
      <h3 className="text-center p-2 font-bold">
        {" "}
        Copyright &copy; SUHAYA THE DEV
      </h3>
    </footer>
  );
};

export default Footer;
