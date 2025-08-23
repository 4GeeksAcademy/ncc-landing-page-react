import React from 'react';

const Card = ({ title = "Card title", description = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sapiente esse necessitatibus neque." }) => {
    return (
        <div className="col-lg-3 col-md-6 mb-4">
            <div className="card h-100">
                <div className="card-img-top bg-secondary d-flex align-items-center justify-content-center" style={{height: "200px"}}>
                    <span className="text-white">500 x 325</span>
                </div>
                <div className="card-body">
                    <h5 className="card-title">{title}</h5>
                    <p className="card-text">{description}</p>
                </div>
                <div className="card-footer">
                    <button className="btn btn-primary">Find Out More!</button>
                </div>
            </div>
        </div>
    );
};
export default Card;