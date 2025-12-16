const Header = () => {
  return (
    <header className="flex justify-between pb-6 flex-row flex-wrap">
      <div className="text-4xl font-bold uppercase font-mono mt-2 ml-4">
        Suhaya store
      </div>
      <ul className="pr-4">
        <li className="font-bold">total products:10</li>
        <li className="font-bold">total price: 100$</li>
        <button className="btn bg-violet-600 text-white font-bold p-2 rounded-2xl">
          view products
        </button>
      </ul>
      <hr className="border-b-2 w-full border-b-blue-700 mt-4" />
    </header>
  );
};

export default Header;
