import { useState } from "react";

function PizzaCard({ pizza, adicionarAoCarrinho }) {
  const [tamanho, setTamanho] = useState(pizza.tamanhos[0]);

  // Quantidade de pedaços por tamanho
  const fatiasPorTamanho = {
    Pequena: 4,
    Média: 6,
    Grande: 12
  };

  // Multiplicador de preço por tamanho
  const multiplicadorPreco = {
    Pequena: 1,
    Média: 1.2,
    Grande: 1.4
  };

  // Preço final conforme tamanho selecionado
  const precoFinal = (
    pizza.preco * multiplicadorPreco[tamanho]
  ).toFixed(2);

  function adicionar() {
    adicionarAoCarrinho({
      ...pizza,
      tamanho,
      fatias: fatiasPorTamanho[tamanho],
      preco: Number(precoFinal)
    });
  }

  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow">
        <img
          src={pizza.img}
          className="card-img-top"
          alt={pizza.nome}
          style={{ height: "200px", objectFit: "cover" }}
        />

        <div className="card-body d-flex flex-column">
          <h5 className="card-title text-center fw-bold">
            {pizza.nome}
          </h5>

          <p className="text-center fw-bold text-warning fs-5">
            R$ {precoFinal}
          </p>

          {/* TAMANHO */}
          <label className="fw-bold mb-1">Tamanho:</label>
          <select
            className="form-select mb-2"
            value={tamanho}
            onChange={(e) => setTamanho(e.target.value)}
          >
            {pizza.tamanhos.map((t, index) => (
              <option key={index} value={t}>
                {t}
              </option>
            ))}
          </select>

          {/* FATIAS */}
          <p className="text-center mb-3">
            🍕 <strong>{fatiasPorTamanho[tamanho]}</strong> pedaços
          </p>

          <button
            className="btn btn-warning fw-bold mt-auto"
            onClick={adicionar}
          >
            Adicionar ao carrinho
          </button>
        </div>
      </div>
    </div>
  );
}

export default PizzaCard;
