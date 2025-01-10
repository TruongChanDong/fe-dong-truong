import React from "react";
import Banner from "../../components/banner/banner";
import FeaturedProducts from "../../components/feature-product/feature-product";
import Slider from "../../components/slider/slider";
import Share from "../../components/share-product/share";

const Home = () => {
  return (
    <div>
      <Banner />
      <FeaturedProducts />
      <Slider />
      <Share />
    </div>
  );
};

export default Home;
