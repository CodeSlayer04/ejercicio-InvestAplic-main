import React from "react";

function Card({ title, description, img }) {
  return (
    <div className="card">
      <img src={img} alt={title} />
      <div className="card-body">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default Card;
