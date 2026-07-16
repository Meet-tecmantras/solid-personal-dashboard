import ClockCard from "./components/ClockCard";
import WeatherCard from "./components/WeatherCard";
import TodoCard from "./components/TodoCard";
import QuoteCard from "./components/QuoteCard";

const App = () => (
  <main class="page">
    <header class="hero">
      <p class="eyebrow">Daily Essentials</p>
      <h1>Personal Home Dashboard</h1>
      <p class="subtitle">
        Keep your local time, weather, tasks, and motivation in view throughout the day.
      </p>
    </header>

    <section class="grid">
      <ClockCard />
      <WeatherCard />
      <TodoCard />
      <QuoteCard />
    </section>
  </main>
);

export default App;
