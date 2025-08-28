import { useState } from "react";

type Tarefa = {
  id: number;
  titulo: string;
  concluida: boolean;
};

function ListaTarefas() {
  const [listaTarefas, setListaTarefas] = useState<Tarefa[]>([]);
  const [tarefa, setTarefa] = useState<string>("");

  const adicionarTarefa = () => {
    if (tarefa.trim() === "") return;

    const novaTarefa: Tarefa = {
      id: Date.now(),
      titulo: tarefa,
      concluida: false,
    };

    setListaTarefas([...listaTarefas, novaTarefa]);
    setTarefa("");
  };

  const removerTarefa = (id: number) => {
    setListaTarefas(listaTarefas.filter((tarefa) => tarefa.id !== id));
  };

  const alternarConclusao = (id: number) => {
    const novaLista = listaTarefas.map((tarefa) =>
      tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
    );
    setListaTarefas(novaLista);
  };

  return (
    <div>
      <h2>Componente Tarefa</h2>

      <input
        type="text"
        value={tarefa}
        onChange={(e) => setTarefa(e.target.value)}
        placeholder="Digite uma tarefa"
      />
      <button onClick={adicionarTarefa}>Adicionar</button>

      {listaTarefas.length === 0 ? (
        <p>
          Nenhuma tarefa adicionada ainda. Digite uma e clique em{" "}
          <b>Adicionar</b>.
        </p>
      ) : (
        <ul>
          {listaTarefas.map((tarefa) => (
            <li key={tarefa.id}>
              {tarefa.titulo}
              <input
                type="checkbox"
                checked={tarefa.concluida}
                onChange={() => alternarConclusao(tarefa.id)}
              />
              {tarefa.concluida && (
                <span>Parabéns! Você concluiu a tarefa!</span>
              )}

              <button onClick={() => removerTarefa(tarefa.id)}>Excluir</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ListaTarefas;
