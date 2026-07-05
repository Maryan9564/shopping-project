
import Approter from "../routes/Approter";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import Features from "../components/Features";
import ProductCard from "../components/ProductCard";
import FeaturedProducts from "../components/FeaturedProducts";

function Home() {
  return (
        <>
    <Navbar />
   <Hero/>
   <Features/>
   <FeaturedProducts/>
   <ProductCard/>
   <Categories/>
   
    <Footer />
    </>
  );
}       
export default Home;