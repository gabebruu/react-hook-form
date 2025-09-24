// Importa hooks do React e do react-hook-form
import { useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";

// Componente principal da aplicação
export default function TaskList() {
  // useEffect roda quando o componente é montado
  useEffect(() => {
    document.title = "Lista de Tarefas"; // altera o título da aba do navegador
  }, []);

  // useForm controla o formulário e estados dos inputs
  const { control, register, watch } = useForm({
    defaultValues: {
      tasks: [{ text: "Exemplo de tarefa", completed: false }], // valor inicial
    },
  });

  // useFieldArray permite trabalhar com arrays de campos dinâmicos
  const { fields, append, remove } = useFieldArray({
    control, // conecta com o formulário
    name: "tasks", // nome do campo que vai conter o array
  });

  // "watch" observa mudanças no formulário em tempo real
  const watchTasks = watch("tasks"); // observa todas as tarefas
  const total = watchTasks.length; // quantidade total
  const concluídas = watchTasks.filter(t => t.completed).length; // conta quantas estão concluídas
  const pendentes = total - concluídas; // total de pendentes

  // Estilo inline para botões verdes
  const buttonGreen = {
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    padding: "8px 16px",
    cursor: "pointer",
    borderRadius: "4px",
  };

  // Estilo inline para botões vermelhos
  const buttonRed = {
    backgroundColor: "#f44336",
    color: "white",
    border: "none",
    padding: "6px 12px",
    cursor: "pointer",
    borderRadius: "4px",
  };

  // Retorno do JSX
  return (
    <div
      style={{
        height: "100vh", // ocupa altura total da tela
        width: "100vw",  // ocupa largura total da tela
        display: "flex", // usa flexbox
        justifyContent: "center", // centraliza horizontalmente
        alignItems: "center", // centraliza verticalmente
        backgroundColor: "#f0f0f0", // cor de fundo cinza claro
      }}
    >
      {/* Card centralizado */}
      <div
        style={{
          backgroundColor: "white", // fundo branco
          padding: "32px", // espaçamento interno
          borderRadius: "8px", // bordas arredondadas
          boxShadow: "0 0 10px rgba(0,0,0,0.1)", // sombra leve
          textAlign: "center", // texto centralizado
          minWidth: "300px", // largura mínima
        }}
      >
        <h1 style={{ marginBottom: "20px" }}>Lista de Tarefas</h1>

        {/* Botões principais */}
        <div
          style={{
            marginBottom: "20px", // espaçamento abaixo
            display: "flex", // usa flexbox
            justifyContent: "center", // centraliza os botões
            gap: "10px", // espaço entre eles
          }}
        >
          {/* Botão para adicionar tarefa */}
          <button
            type="button"
            onClick={() => append({ text: "", completed: false })} // adiciona uma tarefa vazia
            style={buttonGreen}
          >
            Adicionar Tarefa
          </button>

          {/* Botão para guardar lista (aqui só mostra no console) */}
          <button
            type="button"
            onClick={() => console.log(watchTasks)} // imprime no console a lista de tarefas
            style={buttonGreen}
          >
            Guardar Lista
          </button>
        </div>

        {/* Lista de tarefas */}
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {fields.map((field, index) => {
            const task = watchTasks[index]; // pega a tarefa correspondente
            return (
              <li
                key={field.id} // chave única exigida pelo React
                style={{
                  display: "flex", // usa flexbox
                  alignItems: "center", // alinha verticalmente
                  justifyContent: "space-between", // espaço entre elementos
                  marginBottom: "10px", // espaçamento abaixo
                }}
              >
                {/* Checkbox e input/texto da tarefa */}
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  {/* Checkbox para marcar como concluída */}
                  <input type="checkbox" {...register(`tasks.${index}.completed`)} />

                  {/* Se concluída, mostra texto riscado, senão input editável */}
                  {task.completed ? (
                    <span style={{ textDecoration: "line-through" }}>{task.text}</span>
                  ) : (
                    <input
                      {...register(`tasks.${index}.text`)} // registra o input no react-hook-form
                      style={{ width: "200px", padding: "4px" }}
                    />
                  )}
                </div>

                {/* Botão para remover tarefa */}
                <button
                  type="button"
                  onClick={() => remove(index)} // remove pelo índice
                  style={buttonRed}
                >
                  Remover
                </button>
              </li>
            );
          })}
        </ul>

        {/* Estado atual da lista */}
        <div style={{ marginTop: "20px" }}>
          <strong>Estado Atual:</strong>
          <div>Total de tarefas: {total}</div>
          <div>Concluídas: {concluídas}</div>
          <div>Pendentes: {pendentes}</div>
        </div>
      </div>
    </div>
  );
}
