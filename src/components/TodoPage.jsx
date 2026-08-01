import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useShared } from "../useShared";

const STATUS_ORDER = ["todo", "doing", "done"];
const STATUS_LABEL = { todo: "à faire", doing: "en cours", done: "fait" };
const STATUS_COLOR = { todo: "#9b83c4", doing: "#e8d93e", done: "#6b7b4f" };

export default function TodoPage() {
  const [todos, saveTodos, ready] = useShared("wedding/todos", []);
  const [draft, setDraft] = useState("");

  const addTodo = () => {
    const text = draft.trim();
    if (!text) return;
    saveTodos([...todos, { id: `${Date.now()}`, text, status: "todo", importance: 5 }]);
    setDraft("");
  };

  const cycleStatus = (id) => {
    saveTodos(
      todos.map((t) => {
        if (t.id !== id) return t;
        const idx = STATUS_ORDER.indexOf(t.status);
        return { ...t, status: STATUS_ORDER[(idx + 1) % STATUS_ORDER.length] };
      })
    );
  };

  const setImportance = (id, val) => {
    saveTodos(todos.map((t) => (t.id === id ? { ...t, importance: Number(val) } : t)));
  };

  const removeTodo = (id) => saveTodos(todos.filter((t) => t.id !== id));

  const sorted = [...todos].sort((a, b) => b.importance - a.importance);
  const doneCount = todos.filter((t) => t.status === "done").length;

  return (
    <div className="page">
      <div className="eyebrow">Préparatifs</div>
      <h1 className="title serif-title">La liste à faire</h1>
      <p className="subtitle">
        {todos.length > 0
          ? `${doneCount} / ${todos.length} terminées · touchez le rond pour changer l'état`
          : "Touchez le rond pour changer l'état, le curseur classe par importance."}
      </p>

      <div className="add-row">
        <input
          className="text-input"
          placeholder="Ajouter une tâche…"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTodo()}
        />
        <button className="icon-btn accent" onClick={addTodo} aria-label="Ajouter">
          <Plus size={18} />
        </button>
      </div>

      {ready && sorted.length === 0 && (
        <div className="empty">Rien encore — ajoutez votre première tâche.</div>
      )}

      <div className="todo-list">
        {sorted.map((t) => (
          <div className="todo-card" key={t.id}>
            <div className="todo-top">
              <button
                className="status-dot"
                style={{ background: STATUS_COLOR[t.status] }}
                onClick={() => cycleStatus(t.id)}
                aria-label={STATUS_LABEL[t.status]}
                title={STATUS_LABEL[t.status]}
              />
              <span className="todo-text">{t.text}</span>
              <button className="icon-btn ghost" onClick={() => removeTodo(t.id)} aria-label="Supprimer">
                <Trash2 size={15} />
              </button>
            </div>
            <div className="todo-bottom">
              <input
                type="range"
                min="1"
                max="10"
                value={t.importance}
                onChange={(e) => setImportance(t.id, e.target.value)}
                className="slider"
              />
              <span className="importance-badge">{t.importance}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
