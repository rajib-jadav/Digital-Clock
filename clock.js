(function () {
  //set TZ
  const TZ = "Asia/Kolkata";
  let use24Hour = false;

  // DOM select
  const elHours = document.getElementById("hours");
  const elMinutes = document.getElementById("minutes");
  const elSeconds = document.getElementById("seconds");
  const elDate = document.getElementById("date");

  // used Formatter
  function createTimeFormatter(hour12) {
    return new Intl.DateTimeFormat(undefined, {
      timeZone: TZ,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12
    });
  }

  const dateFormatter = new Intl.DateTimeFormat(undefined, {
    timeZone: TZ,
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric"
  });

  //Time EXTRACTION
  function getTimeParts(date, hour12) {
    const parts = createTimeFormatter(hour12).formatToParts(date);
    const map = {};
    parts.forEach(p => (map[p.type] = p.value));

    return {
      hour: map.hour,
      minute: map.minute,
      second: map.second
    };
  }

  // clock render
  function renderClock() {
    const now = new Date();
    const parts = getTimeParts(now, !use24Hour);

    elHours.textContent = parts.hour;
    elMinutes.textContent = parts.minute;

    // Smooth seconds animation
    elSeconds.classList.remove("tick");
    void elSeconds.offsetWidth; // force reflow
    elSeconds.textContent = parts.second;
    elSeconds.classList.add("tick");

    // Date
    elDate.textContent = dateFormatter.format(now);
  }

  // drift free Tracking
  let tickTimer = null;

  function scheduleTick() {
    if (tickTimer) clearTimeout(tickTimer);

    renderClock();

    const delay = 1000 - (Date.now() % 1000);

    tickTimer = setTimeout(function tick() {
      renderClock();
      tickTimer = setTimeout(tick, 1000 - (Date.now() % 1000));
    }, delay);
  }

  // start
  document.addEventListener("DOMContentLoaded", scheduleTick);
})();
