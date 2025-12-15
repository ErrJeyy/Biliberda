const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

app.use(express.static(__dirname));

io.on("connection", socket => {

  socket.on("join", name => {
    socket.username = name;
    io.emit("message", {
      name: "Система",
      text: ${name} вошёл в чат
    });
  });

  socket.on("message", data => {
    io.emit("message", data);
  });

});

const PORT = process.env.PORT || 3000;
http.listen(PORT;, () => {
  console.log("Сервер запущен");
});