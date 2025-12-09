import axios from "axios";
import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { Base_URL } from "../data/Data";
import "../css/Header.css";
const Header = () => {
  const [region, setRegion] = useState([]);
  useEffect(() => {
    axios(`${Base_URL}`).then((res) => {
      setRegion(res.data.map((item) => item.region));
    });
  }, []);

  const regions = [...new Set(region)];

  return (
    <header>
      <h1>Countries App</h1>
      <ul className="basliq">
        <li>
          <NavLink to="/">All Countries</NavLink>
        </li>
        {regions.map((item, index) => (
          <li key={index}>
            <NavLink to={`/${item.toLowerCase()}`}>{item}</NavLink>
          </li>
        ))}
      </ul>
    </header>
  );
};

export default Header;
