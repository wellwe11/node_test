import express from "express";

const app = express();
const port = 3000;

app.listen(port);

app.get("/", (req, res) => {
  res.sendFile("./views/index.html", { root: import.meta.dirname });
});

app.get("/about", (req, res) => {
  res.sendFile("./views/about.html", { root: import.meta.dirname });
});

app.get("/contact-me", (req, res) => {
  res.sendFile("./views/contact-me.html", { root: import.meta.dirname });
});

app.use((req, res) => {
  res.sendFile("./views/404.html", { root: import.meta.dirname });
});
