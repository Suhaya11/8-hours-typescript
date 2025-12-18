import { Link, useLocation } from "react-router-dom";
const HeaderBtn = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";
  return (
    <button className="btn bg-violet-600 text-white font-bold p-2 rounded-2xl">
      <Link to={!isHome ? "/" : "/cart"}>
        {!isHome ? " Go to Home" : " Go to Cart"}
      </Link>
    </button>
  );
};

export default HeaderBtn;
