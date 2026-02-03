import PizzaCard from "./PizzaCard";
import styles from "../Styles/landingpage.module.css"; // Ajustado para 'Styles' com S maiúsculo
import { useFetch } from "../hooks/usefetch"; // Usando o hook que criamos com useEffect

function LandingPage({ adicionarAoCarrinho, unidade }) {
  // Requisito: Requisição HTTP via Custom Hook
  const { data, loading } = useFetch("/pizzas.json");

  // Garantir que pizzas seja um array vazio enquanto carrega para não dar erro no filter
  const pizzas = data || [];

  const pizzasSalgadas = pizzas.filter(
    pizza => pizza.categoria === "salgada"
  );

  const pizzasDoces = pizzas.filter(
    pizza => pizza.categoria === "doce"
  );

  if (loading) return (
    <div className="container mt-5 text-center">
      <div className="spinner-border text-warning" role="status"></div>
      <p>Carregando cardápio de {unidade}...</p>
    </div>
  );

  return (
    <div className="container mt-4 pb-5">
      {/* TÍTULO DO CARDÁPIO - Requisito: CSS Modules */}
      <h2 className={styles.titulo}>Nosso Cardápio</h2>
      <p className="text-muted">Unidade: {unidade}</p>

      {/* SALGADAS - Requisito: Reuso de componente através de loop */}
      <h3 className="mt-4 mb-3 text-warning fw-bold">🍕 Pizzas Salgadas</h3>
      <div className="row">
        {pizzasSalgadas.map(pizza => (
          <PizzaCard
            key={pizza.id}
            pizza={pizza}
            adicionarAoCarrinho={adicionarAoCarrinho}
          />
        ))}
      </div>

      {/* DOCES */}
      <h3 className="mt-5 mb-3 text-danger fw-bold">🍫 Pizzas Doces</h3>
      <div className="row">
        {pizzasDoces.map(pizza => (
          <PizzaCard
            key={pizza.id}
            pizza={pizza}
            adicionarAoCarrinho={adicionarAoCarrinho}
          />
        ))}
      </div>
    </div>
  );
}

export default LandingPage;