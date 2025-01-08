import React from "react";
import Banner from "../../components/banner";
import FeaturedProducts from "../../components/feature-product";
import Slider from "../../components/slider";
import Share from "../../components/share";
import Header from "../../components/headers/header";
const Home = () => {
    return (React.createElement("div", null,
        React.createElement(Header, null),
        React.createElement(Banner, null),
        React.createElement(FeaturedProducts, null),
        React.createElement(Slider, null),
        React.createElement(Share, null)));
};
export default Home;
