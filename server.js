const express = require('express');
const multer = require('multer');
const { Storage } = require('@google-cloud/storage');
const path = require('path');

const app = express();
const port = process.env.PORT || 8080;
const storage = new Storage();
const bucketName = 'tu-nombre-de-bucket'; // ⚠️ reemplázalo

const upload = multer({ storage: multer.memoryStorage() });

app.get('/', (req, res) => {
  res.send('App Node.js desplegada en Cloud Run 🚀');
});

app.post('/upload', upload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).send('No se subió ningún archivo');

  const blob = storage.bucket(bucketName).file(req.file.originalname);
  const blobStream = blob.createWriteStream();

  blobStream.on('error', err => res.status(500).send(err.message));
  blobStream.on('finish', () => res.send(`Archivo ${req.file.originalname} subido correctamente`));

  blobStream.end(req.file.buffer);
});

app.listen(port, () => console.log(`Servidor escuchando en el puerto ${port}`));
