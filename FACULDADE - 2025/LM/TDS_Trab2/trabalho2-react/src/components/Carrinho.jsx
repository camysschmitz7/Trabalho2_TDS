import { useState } from "react";

function Carrinho({ itens, setCarrinho, mudarPagina }) {
  const [pagamento, setPagamento] = useState("Pix");

  // Requisito: Executar códigos Javascript nos JSX (Cálculo do total)
  const total = itens.reduce((soma, item) => soma + item.preco, 0);

  // Função para finalizar a compra
  function finalizarCompra() {
    if (itens.length === 0) {
      alert("Seu carrinho está vazio!");
      return;
    }

    // Exibe a mensagem de sucesso conforme solicitado
    alert(
      `🍕 Compra finalizada com sucesso!\n` +
      `Forma de pagamento: ${pagamento}\n` +
      `Total: R$ ${total.toFixed(2)}\n` +
      `Obrigado por escolher a Tonhão Pizzaria!`
    );

    // Requisito: Manipulação de estado (Zera o carrinho no componente pai)
    setCarrinho([]);

    // Navegação condicional: Volta para a Home após concluir
    mudarPagina("home");
  }

  return (
    <div className="container mt-5 pt-5">
      <h2 className="text-center fw-bold mb-4">🛒 Seu Carrinho</h2>

      {itens.length === 0 ? (
        <div className="text-center py-5">
          <p className="fs-4">Seu carrinho está vazio</p>
          <button 
            className="btn btn-warning fw-bold" 
            onClick={() => mudarPagina("cardapio")}
          >
            Ir para o Cardápio
          </button>
        </div>
      ) : (
        <>
          <ul className="list-group mb-4 shadow-sm">
            {itens.map((item, index) => (
              <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
                <div>
                  <strong>{item.nome}</strong> <br />
                  <small className="text-muted">{item.categoria}</small>
                </div>
                <span className="fw-bold text-warning">R$ {item.preco.toFixed(2)}</span>
              </li>
            ))}
          </ul>

          <div className="card p-3 shadow mb-4 border-0">
            <h5 className="fw-bold mb-3">Forma de Pagamento</h5>
            <select
              className="form-select"
              value={pagamento}
              onChange={(e) => setPagamento(e.target.value)}
            >
              <option value="Pix">Pix</option>
              <option value="Cartão">Cartão</option>
              <option value="Dinheiro">Dinheiro</option>
            </select>
          </div>

          <h4 className="text-end fw-bold">
            Total: <span className="text-warning">R$ {total.toFixed(2)}</span>
          </h4>

          {/* Requisito: Evento de Clique (Tipo 1 de 3 exigidos) */}
          <button 
            className="btn btn-warning fw-bold w-100 mt-3 p-3 shadow"
            onClick={finalizarCompra}
          >
            Finalizar Pedido
          </button>
        </>
      )}
    </div>
  );
}

export default Carrinho;