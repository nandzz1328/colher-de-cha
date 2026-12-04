import CartaoReceita from "./CartaoReceita";

function ListaReceitas({ receitas }) {
  return (
    <div className="lista-receitas">
      {receitas.map((receita) => (
        <CartaoReceita key={receita.id} receita={receita} />
      ))}
    </div>
  );
}

export default ListaReceitas;
