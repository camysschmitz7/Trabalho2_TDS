import { useState } from "react";

function Cadastro({ setUsuario }) {
  const [form, setForm] = useState({
    nome: "",
    email: "",
    senha: "",
    idade: "",
    termos: false
  });

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setUsuario(form);
    alert("Cadastro realizado com sucesso!");
  }

  return (
   
      <div className="container" style={{ maxWidth: "500px", marginTop: "100px" }}>
      <div className="card shadow">
        <div className="card-body">
          <h3 className="text-center mb-5 text-warning">
            Cadastro do Cliente 🍕
          </h3>

          <form onSubmit={handleSubmit}>
            <input
              className="form-control mb-3"
              placeholder="Nome"
              name="nome"
              onChange={handleChange}
            />

            <input
              className="form-control mb-3"
              placeholder="Email"
              type="email"
              name="email"
              onChange={handleChange}
            />

            <input
              className="form-control mb-3"
              placeholder="Senha"
              type="password"
              name="senha"
              onChange={handleChange}
            />

            <input
              className="form-control mb-3"
              placeholder="Idade"
              type="number"
              name="idade"
              onChange={handleChange}
            />

            <div className="form-check mb-3">
              <input
                className="form-check-input"
                type="checkbox"
                name="termos"
                onChange={handleChange}
              />
              <label className="form-check-label">
                Aceito os termos
              </label>
            </div>

            <button className="btn btn-warning w-100 fw-bold">
              Cadastrar
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Cadastro;
