import useFetch from "./Hooks/useFetch";
import IndividualItem from "./IndividualItem";
// import useFetch from "./Hooks/useFetch";
export type myArrayType = {
  name: string;
  path: string;
  price: number;
  status: string;
  description: string;
  isInTheCart?: boolean;
}[];
// export const myArray: myArrayType = [
//   {
//     name: "first watch",
//     path: "src/assets/images/1stWatch.jpeg",
//     price: 299,
//     status: "available",
//   },
//   {
//     name: "second blue headed watch",
//     path: "src/assets/images/secondBlueHEadedWatch.avif",
//     price: 233,
//     status: "available",
//   },
//   {
//     name: "Golden coloured watch",
//     path: "src/assets/images/goldenColouredWatch.avif",
//     price: 230,
//     status: "available",
//   },
//   {
//     name: "Black phone",
//     path: "src/assets/images/blackPhone.jpeg",
//     price: 230,
//     status: "available",
//   },
//   {
//     name: "Light blue phone",
//     path: "src/assets/images/ligthbluePhone.jpeg",
//     price: 230,
//     status: "available",
//   },
// ];
const Home = () => {
  const { data } = useFetch("http://localhost:3000/products");
  const myData: myArrayType = data as unknown as myArrayType;
  return (
    <div className="flex  flex-row flex-wrap my-0 mx-auto gap-4 max-[400px]:justify-start">
      {/* {myData?.map((p) => (
        <>{JSON.stringify(p) + ","}</>
      ))} */}
      {myData?.map((product, index) => (
        <IndividualItem product={product} index={index} />
      ))}
    </div>
  );
};

export default Home;
