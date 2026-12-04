import { useState } from "react";

function BarraPesquisa({ pesquisar }) {
  const [texto, setTexto] = useState("");

  function pesquisarReceita() {
    pesquisar(texto);
  }

  return (
    <div className="barra-pesquisa">
      <input
        type="text"
        placeholder="Pesquise uma receita..."
        value={texto}
        onChange={(evento) => setTexto(evento.target.value)}
      />

      <button onClick={pesquisarReceita}>
        Pesquisar
      </button>
    </div>
  );
}

export default BarraPesquisa;