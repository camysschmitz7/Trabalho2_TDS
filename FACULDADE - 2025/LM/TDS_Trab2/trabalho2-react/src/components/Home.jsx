import { useState } from "react";
import styles from "../Styles/Home.module.css"; 
import { useFetch } from "../hooks/usefetch";   

function Home({ mudarPagina, nomeUsuario = "Cliente", aoInteragir }) {
  const [contador, setContador] = useState(0); 
  const [isHovered, setIsHovered] = useState(false); 
  const [formFeedback, setFormFeedback] = useState({ nome: "", nota: 5, mensagem: "" }); 
  const [comentariosLocais, setComentariosLocais] = useState([]); 

  const { data: dadosPizzaria, loading } = useFetch("https://parallelum.com.br/fipe/api/v1/carros/marcas");

  const handleKeyDown = (e) => {
    if (e.key === "Enter") console.log("Evento de teclado (Tipo 2) ativado.");
  };

  const handleEnviarFeedback = (e) => {
    e.preventDefault(); // Evento de Formulário (Tipo 3)
    setComentariosLocais([...comentariosLocais, formFeedback]);
    setFormFeedback({ nome: "", nota: 5, mensagem: "" });
    if(aoInteragir) aoInteragir(); 
  };

  return (
    <>
      {/* HERO SECTION */}
      <div style={{
          backgroundImage: "url('/home/pizza5.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "80vh",
          position: "relative"
        }}>
        <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(0, 0, 0, 0.6)" }} />
        
        <div className="container h-100 d-flex align-items-center justify-content-center" style={{ position: "relative" }}>
          <div className="text-white text-center">
            <h1 className={`${styles.heroTitle} text-warning fw-bold display-4`}>
              🍕 Tonhão Pizzaria
            </h1>

            <div className="mx-auto" style={{ maxWidth: "700px" }}>
              <p className="fs-5 mt-3">
                Bem-vindo à <strong>Tonhão Pizzaria</strong>, onde o sabor e a qualidade
                se encontram em cada fatia. Localizada na <strong>Avenida Paraná, nº 911</strong>,
                em <strong>Foz do Iguaçu</strong>, oferecemos as melhores pizzas artesanais
                da cidade.
              </p>
            </div>

            <p className="fs-5 mt-2">
              <strong>Pedidos:</strong> +55 45 99907-7987
            </p>

            <button
              className={`btn fw-bold mt-4 px-5 py-2 ${isHovered ? styles.botaoAtivo : styles.botaoNormal}`}
              onMouseEnter={() => setIsHovered(true)} // Evento de Mouse (Tipo 1)
              onMouseLeave={() => setIsHovered(false)}
              onClick={() => {
                setContador(contador + 1);
                mudarPagina("cardapio");
              }}
            >
              Ver Cardápio {contador > 0 && `(${contador})`}
            </button>
          </div>
        </div>
      </div>

      {/* HORÁRIO DE FUNCIONAMENTO - RESTAURADO */}
      <div className="container mt-5">
        <h2 className="text-center fw-bold mb-4">Horário de Funcionamento</h2>
        <div className="table-responsive col-md-8 mx-auto">
          <table className="table table-bordered table-striped text-center shadow-sm">
            <thead className="table-warning">
              <tr>
                <th>Dia</th>
                <th>Horário</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Segunda-feira</td>
                <td className="text-danger fw-bold">Fechado</td>
              </tr>
              <tr>
                <td>Terça a Sexta</td>
                <td>18:00 - 23:00</td>
              </tr>
              <tr>
                <td>Sábado e Domingo</td>
                <td>12:00 - 23:00</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* FEEDBACKS E FORMULÁRIO */}
      <div className="container mt-5 pb-5">
        <div className="row">
          {comentariosLocais.map((item, index) => (
            <div key={index} className="col-md-4 mb-3">
              <div className="card shadow-sm p-3 border-0">
                <h5>{"⭐".repeat(item.nota)}</h5>
                <p className="fst-italic">"{item.mensagem}"</p>
                <small className="fw-bold">— {item.nome}</small>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 card p-4 shadow-sm mx-auto border-0" style={{ maxWidth: "500px", backgroundColor: "#f8f9fa" }}>
          <h4 className="text-center mb-3 text-warning fw-bold">Deixe sua Avaliação ⭐</h4>
          <form onSubmit={handleEnviarFeedback}>
            <input 
              type="text" className="form-control mb-2" placeholder="Seu Nome" 
              value={formFeedback.nome}
              onKeyDown={handleKeyDown} 
              onChange={(e) => setFormFeedback({...formFeedback, nome: e.target.value})}
              required 
            />
            
            <select 
              className="form-select mb-2" 
              value={formFeedback.nota}
              onChange={(e) => setFormFeedback({...formFeedback, nota: Number(e.target.value)})}
            >
              <option value={5}>Excelente ⭐⭐⭐⭐⭐</option>
              <option value={4}>Muito Bom ⭐⭐⭐⭐</option>
              <option value={3}>Regular ⭐⭐⭐</option>
              <option value={2}>Ruim    ⭐⭐ </option>
              <option value={1}>Pessimo ⭐</option>
            </select>

            <textarea 
              className="form-control mb-2" placeholder="O que achou?" 
              value={formFeedback.mensagem}
              onChange={(e) => setFormFeedback({...formFeedback, mensagem: e.target.value})}
              required 
            />

            <div className="d-flex gap-2">
              <input type="number" className="form-control mb-2" placeholder="Idade" />
              <div className="form-check pt-2">
                <input type="checkbox" className="form-check-input" id="chkPub" />
                <label className="form-check-label" htmlFor="chkPub">Público</label>
              </div>
            </div>

            <button className="btn btn-warning w-100 fw-bold mt-2">Enviar Avaliação</button>
          </form>
        </div>
      </div>
    </>
  );
}

export default Home;