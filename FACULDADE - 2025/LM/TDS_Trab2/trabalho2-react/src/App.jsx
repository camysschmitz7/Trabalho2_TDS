import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./components/Home";
import LandingPage from "./components/LandingPage";
import Carrinho from "./components/Carrinho";
import Cadastro from "./components/Cadastro";

function App() {
  // Requisito: Uso de useState de pelo menos 3 tipos (comum, array, objeto)
  const [pagina, setPagina] = useState("home"); // Tipo comum (string)
  const [carrinho, setCarrinho] = useState([]); // Tipo array
  const [usuario, setUsuario] = useState({ nome: "", email: "", logado: false }); // Tipo objeto

  // Requisito: Variáveis comuns para passar via Prop
  const cidadeUnidade = "Foz do Iguaçu";

  // Requisito: Prop do tipo Função
  function adicionarAoCarrinho(pizza) {
    setCarrinho([...carrinho, pizza]);
    console.log(`Log: ${pizza.nome} adicionado ao carrinho.`);
  }

  // Função para simular interação exigida nos requisitos
  const registrarAcesso = () => {
    console.log("Evento: Usuário acessou a seção principal.");
  };

  return (
    // Requisito: Uso de Bootstrap para layout (d-flex e min-vh-100 para o sticky footer)
    <div className="d-flex flex-column min-vh-100">
      
      {/* HEADER: Passando State e Variável Comum */}
      <Header
        mudarPagina={setPagina}
        paginaAtual={pagina}
        qtdCarrinho={carrinho.length}
      />

      {/* CONTEÚDO: flex-fill garante que o main ocupe o espaço e empurre o footer para baixo */}
      <main className="flex-fill">
        
        {/* Renderização Condicional utilizando useState */}
        {pagina === "home" && (
          <Home 
            mudarPagina={setPagina}                    // Prop tipo State
            nomeUsuario={usuario.nome || "Cliente"}     // Prop tipo Comum
            aoInteragir={registrarAcesso}               // Prop tipo Função
          />
        )}

        {pagina === "cardapio" && (
          <LandingPage 
            adicionarAoCarrinho={adicionarAoCarrinho} 
            unidade={cidadeUnidade} 
          />
        )}

        {pagina === "carrinho" && (
          <Carrinho 
            itens={carrinho} 
            setCarrinho={setCarrinho} // ADICIONADO: Necessário para limpar o carrinho ao finalizar
            mudarPagina={setPagina}   // ADICIONADO: Necessário para voltar à Home ao finalizar
          />
        )}

        {pagina === "cadastro" && (
          <Cadastro setUsuario={setUsuario} />
        )}
      </main>

      {/* FOOTER: Componente fixo no final */}
      <Footer />
    </div>
  );
}

export default App;