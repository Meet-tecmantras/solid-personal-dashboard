import { createSignal, onMount } from "solid-js";

type Quote = {
  text: string;
  author?: string | null;
};

const pickRandom = (items: Quote[]) => items[Math.floor(Math.random() * items.length)];

const QuoteCard = () => {
  const [quotes, setQuotes] = createSignal<Quote[]>([]);
  const [current, setCurrent] = createSignal<Quote | null>(null);
  const [status, setStatus] = createSignal<"loading" | "ready" | "error">("loading");
  const [message, setMessage] = createSignal("");

  const refreshQuote = () => {
    const available = quotes();
    if (available.length === 0) {
      return;
    }
    setCurrent(pickRandom(available));
  };

  const loadQuotes = async () => {
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("https://type.fit/api/quotes");
      if (!response.ok) {
        throw new Error("Unable to fetch quotes right now.");
      }

      const data: Quote[] = await response.json();
      setQuotes(data);
      setCurrent(pickRandom(data));
      setStatus("ready");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Unknown issue fetching quotes.");
    }
  };

  onMount(() => {
    loadQuotes();
  });

  return (
    <article class="card card-quote">
      <div class="card-header">
        <p>Motivational Quote</p>
        <span class="label">Type.fit API</span>
      </div>

      {status() === "error" && message() ? (
        <p class="message error">{message()}</p>
      ) : (
        <div class="quote-block">
          <p class="quote-text">{current()?.text ?? "Loading awesome thoughts…"}</p>
          <p class="quote-author">{current()?.author ? `— ${current()?.author}` : "— Unknown"}</p>
        </div>
      )}

      <button class="btn ghost" type="button" onClick={refreshQuote} disabled={status() === "loading"}>
        New quote
      </button>
    </article>
  );
};

export default QuoteCard;
