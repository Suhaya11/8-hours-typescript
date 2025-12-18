const LoadingData = () => {
  return (
    <>
      <div className="h-full w-full absolute top-0  bg-fuchsia-500 flex  flex-row flex-wrap justify-center content-center">
        <h1 className=" h-10 my-auto mx-0 w-full text-center">
          <p className="border-b-blue-800 border-b-10 border-t-10 border-t-green-500 w-fit my-0 mx-auto p-8 rounded-4xl border-l-10 border-l-black border-r-red-700 border-r-10  bg-white text-black font-bold animate-bounce">
            Loading...
          </p>
        </h1>{" "}
        <h3 className=" h-10 my-auto mx-0 w-full text-center"></h3>
      </div>
    </>
  );
};

export default LoadingData;
