import { useState } from "react";
import "./App.css";

function App() {
  const [filmes, setFilmes] = useState([]);
  const [nome, setNome] = useState("");
  const [genero, setGenero] = useState("");

  const adicionarFilme = () => {
    if (!nome || !genero) return;

    const novoFilme = { nome, genero };

    setFilmes([...filmes, novoFilme]);

    setNome("");
    setGenero("");
  };

  return (
    <div className="container">

      <div className="content">
        <h1>Catálogo de Filmes ou Séries</h1>

        <div className="form">
          <input
            type="text"
            placeholder="Nome do filme"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />

          <input
            type="text"
            placeholder="Gênero"
            value={genero}
            onChange={(e) => setGenero(e.target.value)}
          />

          <button onClick={adicionarFilme}>
            Adicionar Filme/Série
          </button>
        </div>

        <ul>
          {filmes.map((filme, index) => (
            <li key={index}>
              {filme.nome} - {filme.genero}
            </li>
          ))}
        </ul>
      </div>

      <footer>
        <p>Igor Ferreira da Silva -- 14/04/2024</p>
      </footer>

    </div>
  );
}

export default App;