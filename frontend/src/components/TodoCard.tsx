import { createSignal, onMount } from "solid-js";

type TodoItem = {
  id: string;
  text: string;
  completed: boolean;
};

const STORAGE_KEY = "solid-personal-dashboard-todos";

const TodoCard = () => {
  const [todos, setTodos] = createSignal<TodoItem[]>([]);
  const [draft, setDraft] = createSignal("");

  const persist = (items: TodoItem[]) => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    }
  };

  onMount(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setTodos(JSON.parse(stored));
      } catch (err) {
        console.error("Unable to parse saved todos", err);
      }
    }
  });

  const addTodo = () => {
    const trimmed = draft().trim();
    if (!trimmed) return;

    const updated = [
      ...todos(),
      {
        id: crypto.randomUUID?.() ?? `${Date.now()}`,
        text: trimmed,
        completed: false
      }
    ];

    setTodos(updated);
    persist(updated);
    setDraft("");
  };

  const toggleTodo = (id: string) => {
    const updated = todos().map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(updated);
    persist(updated);
  };

  const removeTodo = (id: string) => {
    const updated = todos().filter((todo) => todo.id !== id);
    setTodos(updated);
    persist(updated);
  };

  const remaining = () => todos().filter((todo) => !todo.completed).length;

  return (
    <article class="card card-todo">
      <div class="card-header">
        <p>Todo List</p>
        <span class="label">Local storage</span>
      </div>

      <div class="todo-input">
        <input
          class="input"
          placeholder="Add a new task"
          value={draft()}
          onInput={(event) => setDraft((event.target as HTMLInputElement).value)}
          onKeyDown={(event) => event.key === "Enter" && (event.preventDefault(), addTodo())}
        />
        <button class="btn" type="button" onClick={addTodo}>
          Add
        </button>
      </div>

      <p class="todo-meta">{remaining()} remaining • {todos().length} total</p>

      <ul class="todo-list">
        {todos().map((todo) => (
          <li key={todo.id} classList={{ completed: todo.completed }}>
            <label>
              <input
                type="checkbox"
                checked={todo.completed}
                onInput={() => toggleTodo(todo.id)}
              />
              <span>{todo.text}</span>
            </label>
            <button class="ghost" type="button" onClick={() => removeTodo(todo.id)}>
              ×
            </button>
          </li>
        ))}
      </ul>
    </article>
  );
};

export default TodoCard;
