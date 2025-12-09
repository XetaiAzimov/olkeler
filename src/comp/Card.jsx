import React from "react";
import CountUp from "react-countup";
// import CountUp from "react-countup";

const Card = ({ image, name, population, onClick }) => {
  return (
    <div className="card" onClick={onClick}>
      <img src={image} alt={name} />
      <div className="card-content">
        <p>{name}</p>
        <p>
          Population : <CountUp start={0} end={population} duration={5} />
        </p>
      </div>
    </div>
  );
};

export default Card;
