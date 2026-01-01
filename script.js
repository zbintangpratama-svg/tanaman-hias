function showDateTime() {
  const now = new Date();

  const options = {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  };

  document.getElementById("datetime").innerHTML =
    now.toLocaleDateString("id-ID", options);
}

setInterval(showDateTime, 1000);