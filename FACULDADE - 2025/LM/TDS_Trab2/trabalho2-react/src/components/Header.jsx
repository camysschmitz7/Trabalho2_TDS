function Header({ mudarPagina, paginaAtual, qtdCarrinho }) {
  // Lógica de classe dinâmica para os botões (Requisito: CSS Dinâmico)
  function classeBotao(pagina) {
    return paginaAtual === pagina
      ? "btn btn-dark m-1 fw-bold"
      : "btn btn-outline-dark m-1";
  }

  return (
    <nav
      className="navbar navbar-expand-lg shadow-sm fixed-top"
      style={{ backgroundColor: "#ffc107" }} // Cor oficial da Tonhão Pizzaria
    >
      <div className="container">
        {/* Tornando a marca clicável para voltar para a Home */}
        <span 
          className="navbar-brand fw-bold text-dark" 
          style={{ cursor: 'pointer' }}
          onClick={() => mudarPagina("home")}
        >
          🍕 Tonhão Pizzaria
        </span>

        <div className="d-flex flex-wrap justify-content-center">
          <button
            className={classeBotao("home")}
            onClick={() => mudarPagina("home")}
          >
            Home
          </button>

          <button
            className={classeBotao("cardapio")}
            onClick={() => mudarPagina("cardapio")}
          >
            Cardápio
          </button>

          <button
            className={classeBotao("cadastro")}
            onClick={() => mudarPagina("cadastro")}
          >
            Cadastro
          </button>

          <button
            className={classeBotao("carrinho")}
            onClick={() => mudarPagina("carrinho")}
          >
            🛒 Carrinho{" "}
            {qtdCarrinho > 0 && (
              <span className="badge bg-dark ms-1">
                {qtdCarrinho}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Header;