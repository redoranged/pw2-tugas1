import express from "express";

const app = express();
const port = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).send(`
    <!doctype html>
    <html lang="id">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Home</title>
      </head>
      <body>
        <h1>Halaman Home</h1>
        <p>Project Express untuk tugas Pemrograman Web 2.</p>
      </body>
    </html>
  `);
});

app.get("/AboutMe", (req, res) => {
  res.status(200).send(`
    <!doctype html>
    <html lang="id">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>About Me</title>
      </head>
      <body>
        <h1>About Me</h1>
        <p>Nama: Daniel Dwi Fortuna</p>
        <p>NIM: 23552011007</p>
      </body>
    </html>
  `);
});

app.get("/user/daniel", (req, res) => {
  res.status(200).json({ message: "GET /user/daniel sukses" });
});

app.post("/user/daniel", (req, res) => {
  res.status(200).json({ message: "POST /user/daniel sukses" });
});

app.delete("/user/daniel", (req, res) => {
  res.status(200).json({ message: "DELETE /user/daniel sukses" });
});

app.patch("/user/daniel", (req, res) => {
  res.status(200).json({ message: "PATCH /user/daniel sukses" });
});

app.put("/user/daniel", (req, res) => {
  res.status(200).json({ message: "PUT /user/daniel sukses" });
});

app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});
