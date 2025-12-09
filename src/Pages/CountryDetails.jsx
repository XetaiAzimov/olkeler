import React, { useContext } from "react";
import Card from "../comp/Card";
import CountUp from "react-countup";
import { Link, useParams } from "react-router-dom";
import { FlagContext } from "../context/FlagContext";

const CountryDetails = () => {
  const { id } = useParams();
  const { region, loading } = useContext(FlagContext);
  const myDetal = region.find((item) => item.cca3 === id);

  return (
    <div className="cardd">
       <div className="bayraq">
        <img src={myDetal?.flags.png} alt={myDetal?.name.common} />
        <div>
          <span style={{ fontWeight: "700" }}>Official name: </span>
          {myDetal?.name.official}
        </div>
        <div>
          <span style={{ fontWeight: "700" }}>Common name: </span>
          {myDetal?.name.common}
        </div>
        <p>
          {myDetal?.unMember
            ? "Member of the United Nations"
            : "Not a member of the United Nations"}
        </p>

        <p>
          <span style={{ fontWeight: "700" }}>Region: </span>
          {myDetal?.region}
        </p>
        <p>
          <span style={{ fontWeight: "700" }}>Population: </span>
          {myDetal?.population}
        </p>
        <Link
          title="Map"
          className="map"
          to={myDetal?.maps.googleMaps}
          target="_blank"
        >
         ⛯ map
        </Link>
        <p>
          <span style={{ fontWeight: "700", fontSize: "23px" }}>Borders </span>
        </p>
        <p className="borders">
          {myDetal?.borders.length > 0
            ? myDetal?.borders.map((item, index) => (
                <Link key={index} to={`/country/${item}`}>
                  {item}
                </Link>
              ))
            : "There are no borders"}
        </p>
      </div>
    </div>
  );
};

export default CountryDetails;
