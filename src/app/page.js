import Image from "next/image";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Banner from "./components/Banner";
import FeatureProperties from "./components/FeatureProperties";
import HowItWorks from "./components/HowItWorks";
import Interactive3DCard from "./components/Interactive3DCard";
import CTASection from "./components/CTASection";



export default function Home() {
  return (
    <div className="">
      {/* <Navbar></Navbar> */}
      <Banner></Banner>
        <FeatureProperties></FeatureProperties>
        <HowItWorks></HowItWorks>
        <Interactive3DCard></Interactive3DCard>
        <CTASection></CTASection>
      {/* <Footer></Footer> */}
    </div>
  );
}
