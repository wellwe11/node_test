import { createServer } from "node:http";

const port = 3000;

const server = createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-type", "text/plain");
  res.end("Hello world");
});

server.listen(port, "localhost", () => {
  console.log(`Server is up and running at ${port}`);
});
