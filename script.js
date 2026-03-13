window.onload = function () {
  alert("Welcome to the JavaScript Lab!");
};

function showAlert() {
  alert("This is an alert from JavaScript!");
}

function showDate() {
  let now = new Date();
  const el = document.getElementById("tanggal");
  el.innerHTML = "Current date: " + now.toLocaleString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
  el.classList.add("visible");
}