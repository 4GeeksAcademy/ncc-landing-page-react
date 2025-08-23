import React from "react";
import Navbar from "./Navbar";
import Jumbotron from "./Jumbotron";
import Card from "./Card";
import Footer from "./Footer";

const Home = () => {
  return (
    <>
      <Navbar />
      <Jumbotron />

      <div className="container my-5 card-section">
        <div className="row">
          <Card
            title="Primera Card"
            description="Descripción personalizada para la primera tarjeta."
          />
          <Card
            title="Segunda Card"
            description="Descripción personalizada para la segunda tarjeta."
          />
          <Card
            title="Tercera Card"
            description="Descripción personalizada para la tercera tarjeta."
          />
          <Card
            title="Cuarta Card"
            description="Descripción personalizada para la cuarta tarjeta."
          />
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Home;
