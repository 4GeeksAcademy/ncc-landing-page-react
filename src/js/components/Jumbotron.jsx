import React from "react";

const Jumbotron = () => {
  return (
    <div className="bg-light py-5 jumbotron-section">
      <div className="container">
        <div className="row">
          <div className="col-12 text-center">
            <h1 className="display-4">A Warm Welcome!</h1>
            <p className="lead">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ipsa,
              ipsam, eligendi, in quo sunt possimus non incidunt odit vero
              aliquid similique quaerat nam nobis illo aspernatur vitae fugiat
              numquam repellat.
            </p>
            <button className="btn btn-primary btn-lg">Call to action!</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Jumbotron;
