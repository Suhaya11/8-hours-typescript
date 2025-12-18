import { Link } from "react-router";
const The404 = () => {
  return (
    <>
      <div className="min-h-90  flex  flex-row flex-wrap justify-center content-center">
        <h1 className=" h-10 my-auto mx-0 w-full text-center">
          OPPS You missed your way
        </h1>{" "}
        <h3 className=" h-10 my-auto mx-0 w-full text-center">
          <button className="btn bg-violet-600 text-white font-bold p-2 rounded-2xl">
            <Link to={"/"}>{" Go to Home"}</Link>
          </button>
        </h3>
      </div>
    </>
  );
};

export default The404;
