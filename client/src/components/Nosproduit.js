import React, { useState } from "react";
import "./Nosproduit.css";
import { useSelector } from "react-redux";
import ProductCard from "./ProductCard";

function Nosproduit({ ping, setping }) {
  const products = useSelector((state) => state.product.productlist);

  const [categorie, setcategorie] = useState("all");

  return (
    <div className="products-page">

      <div className="sidebar">
        <h2>CATÉGORIES</h2>

        <ul>
          <li
            className={categorie == "all" ? "active" : ""}
            onClick={() => setcategorie("all")}
          >
            Tous
          </li>

          <li
            className={categorie == "Bougies artisanales" ? "active" : ""}
            onClick={() => setcategorie("Bougies artisanales")}
          >
            Bougies artisanales
          </li>

          <li
            className={categorie == "Poteries" ? "active" : ""}
            onClick={() => setcategorie("Poteries")}
          >
            Poteries
          </li>

          <li
            className={categorie == "Décoration" ? "active" : ""}
            onClick={() => setcategorie("Décoration")}
          >
            Décoration
          </li>

          <li
            className={categorie == "Produits en bois" ? "active" : ""}
            onClick={() => setcategorie("Produits en bois")}
          >
            Produits en bois
          </li>

          <li
            className={categorie == "Vêtements traditionnel" ? "active" : ""}
            onClick={() => setcategorie("Vêtements traditionnel")}
          >
            Vêtements traditionnel
          </li>

          <li
            className={categorie == "Tapisserie" ? "active" : ""}
            onClick={() => setcategorie("Tapisserie")}
          >
            Tapisserie
          </li>

          <li
            className={categorie == "Halfa" ? "active" : ""}
            onClick={() => setcategorie("Halfa")}
          >
            Halfa
          </li>

          <li
            className={categorie == "Bijoux" ? "active" : ""}
            onClick={() => setcategorie("Bijoux")}
          >
            Bijoux
          </li>
        </ul>
      </div>

      <div className="products-list">
        {(categorie == "all"
          ? products
          : products?.filter((el) => el.categorie == categorie)
        )?.map((el) => (
          <ProductCard el={el} ping={ping} setping={setping} />
        ))}
      </div>

    </div>
  );
}

export default Nosproduit;