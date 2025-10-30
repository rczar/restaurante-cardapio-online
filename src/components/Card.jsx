import React, { useState } from "react";
import ProductModal from "./ProductModal";
import "./Card.css";

const Card = (props) => {
  const [openModal, setOpenModal] = useState(false);

  const produto = {
    titulo: props.titulo,
    descricao: props.descricao,
    preco: parseFloat(props.preco),
    imagem: props.imagem,
  };

  return (
    <>
      <div
        className="card"
        onClick={() => setOpenModal(true)}
        style={{ cursor: "pointer" }}
      >
        <div className="card__img">
          <img src={props.imagem} alt="Foto Produto" />
        </div>

        <div className="card__textos">
          <h2 className="card__titulo">{props.titulo}</h2>
          <p className="card__descricao">{props.descricao}</p>
          <p className="card__preco">R$ {props.preco}</p>
        </div>
      </div>

      {openModal && (
        <ProductModal produto={produto} onClose={() => setOpenModal(false)} />
      )}
    </>
  );
};

export default Card;
