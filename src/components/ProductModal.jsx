import React, { useState } from "react";
import "./ProductModal.css";

const ProductModal = ({ produto, onClose }) => {
  const [quantidade, setQuantidade] = useState(1);

  if (!produto) return null;

  const aumentar = () => setQuantidade(quantidade + 1);
  const diminuir = () => quantidade > 1 && setQuantidade(quantidade - 1);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ✕
        </button>

        <div className="modal-left">
          <img src={produto.imagem} alt={produto.titulo} />
        </div>

        <div className="modal-right">
          <h2 className="modal-title">{produto.titulo}</h2>
          <p className="modal-descricao">{produto.descricao}</p>

          <div className="modal-preco">
            <span>R$ {produto.preco}</span>
          </div>

          <div className="modal-controles">
            <div className="quantidade">
              <button onClick={diminuir}>−</button>
              <span>{quantidade}</span>
              <button onClick={aumentar}>+</button>
            </div>

            <button className="btn-adicionar">
              Adicionar — R$ {(produto.preco * quantidade).toFixed(2)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
