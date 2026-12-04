import logo from "../assets/logo.jpeg";

function Cabecalho() {
  return (
    <header className="cabecalho">

      <div className="marca">

        <img src={logo} alt="Logo Colher de Chá" />

        <div>
          <h2>Colher de Chá</h2>
          <span>Receitas simples e gostosas</span>
        </div>

      </div>

    </header>
  );
}

export default Cabecalho;

