import React, { useState } from "react";
import artworks from "../../data/artworks";
import ArtworkCard from "./ArtworkCard";
import "./Gallery.css";


function Gallery() {

  const [activeFilter, setActiveFilter] = useState("Todos");


  const categories = [
    "Todos",
    "Ilustração",
    "Arte Digital",
    "Branding",
    "Fotografia"
  ];


  const filteredArtworks =
    activeFilter === "Todos"
      ? artworks
      : artworks.filter(
          (artwork) =>
            artwork.category === activeFilter
        );


  return (

    <section className="gallery-section" id="galeria">


      <div className="gallery-header">

        <span className="section-label">
          Portfólio
        </span>

        <h2>
          Galeria
        </h2>

        <p>
          Trabalhos selecionados,
          experimentações e projetos visuais.
        </p>

      </div>



      <div className="gallery-filters">

        {categories.map((category) => (

          <button
            key={category}
            className={
              activeFilter === category
                ? "active"
                : ""
            }

            onClick={() =>
              setActiveFilter(category)
            }

          >

            {category}

          </button>

        ))}

      </div>



<div 
  className="gallery-grid"
  key={activeFilter}
>

        {filteredArtworks.map((artwork) => (

          <ArtworkCard
            key={artwork.id}
            artwork={artwork}
          />

        ))}


      </div>


    </section>

  );

}


export default Gallery;