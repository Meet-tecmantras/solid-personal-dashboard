import { createSignal, onCleanup, onMount } from "solid-js";

const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const pad = (value: number) => String(value).padStart(2, "0");

const ClockCard = () => {
  const [now, setNow] = createSignal(new Date());

  let timer: number;

  onMount(() => {
    timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => {
      clearInterval(timer);
    };
  });

  onCleanup(() => {
    clearInterval(timer);
  });

  const formattedTime = () => {
    const current = now();
    return `${pad(current.getHours())}:${pad(current.getMinutes())}:${pad(current.getSeconds())}`;
  };

  const formattedDate = () => {
    const current = now();
    return `${weekdays[current.getDay()]}, ${current.toLocaleDateString(undefined, {
      month: "long",
      day: "numeric",
      year: "numeric"
    })}`;
  };

  return (
    <article class="card card-clock">
      <div class="card-header">
        <p>Local Time</p>
        <span class="label">Live</span>
      </div>
      <h2 class="clock-time">{formattedTime()}</h2>
      <p class="clock-date">{formattedDate()}</p>
    </article>
  );
};

export default ClockCard;
