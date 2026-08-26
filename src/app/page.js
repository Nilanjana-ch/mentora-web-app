import Image from "next/image";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Banner from "./components/Banner";
import FeatureProperties from "./components/FeatureProperties";


export default function Home() {
  return (
    <div className="">
      {/* <Navbar></Navbar> */}
      <Banner></Banner>
        <FeatureProperties></FeatureProperties>
      {/* <Footer></Footer> */}
    </div>
  );
}
