function Footer() {
  return (
    <footer className="bg-dark text-white pt-4 pb-2 mt-auto">
      <div className="container text-center">
        <div className="row">
          {/* Informações da Marca */}
          <div className="col-md-6 mb-3">
            <h5 className="text-warning fw-bold">Tonhão Pizzaria 🍕</h5>
            <p className="small">
              Onde o sabor e a qualidade se encontram em cada fatia.
            </p>
          </div>

          {/* Localização e Contato */}
          <div className="col-md-6 mb-3">
            <h5 className="text-warning fw-bold">Onde Estamos</h5>
            <p className="small mb-0">Avenida Paraná, nº 911</p>
            <p className="small">Foz do Iguaçu - PR</p>
          </div>
        </div>

        <hr className="bg-secondary" />

        {/* Direitos Autorais Dinâmicos */}
        <p className="text-muted small mb-0">
          © 2026 - Tonhão Pizzaria.
        </p>
      </div>
    </footer>
  );
}

export default Footer;