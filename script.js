const socket = io();
let name = "";

function login() {
  const input = document.getElementById("username");
  name = input.value;

  if (name.trim() === "") return;

  socket.emit("join", name);

  document.getElementById("login").style.display = "none";
  document.getElementById("chat").style.display = "block";
}

function send() {
  const text = document.getElementById("text").value;
  socket.emit("message", { name, text });
  document.getElementById("text").value = "";
}

socket.on("message", data => {
  const div = document.createElement("div");
  div.className = "message";
  div.innerText = ${data.name}: ${data.text};
  document.getElementById("messages").appendChild(div);
});