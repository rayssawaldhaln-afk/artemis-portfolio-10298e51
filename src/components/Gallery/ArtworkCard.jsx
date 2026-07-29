import React from "react";
import "./ArtworkCard.css";


function ArtworkCard({ artwork }) {

  return (

    <article className="artwork-card">


      <div className="artwork-image">


        <img
          src={artwork.image}
          alt={artwork.title}
          loading="lazy"
        />


        <div className="artwork-overlay">


          <span>
            {artwork.category}
          </span>


          <h3>
            {artwork.title}
          </h3>


          <p>
            {artwork.year}
          </p>


        </div>


      </div>


    </article>

  );

}


export default ArtworkCard;