const http = require("http");

const datos = {
  nombre: "Josue Daniel Herrera Cottom",
  cancionFavorita: "Could You Be Loved - Bob Marley & The Wailers",
};

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(datos, null, 2));
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify({ error: "No encontrado" }));
});

server.listen(3000, () => {
  console.log("API en http://localhost:3000");
});
