const express = require('express');
const multer = require('multer');
const { exec } = require('child_process');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const upload = multer({ dest: 'uploads/' });

app.use(cors()); // ⬅️ ini yang penting

app.post('/convert', upload.single('video'), (req, res) => {
  if (!req.file) {
    return res.status(400).send('No file uploaded');
  }

  const inputPath = req.file.path;
  const outputPath = `uploads/${Date.now()}.gif`;

  exec(`ffmpeg -i ${inputPath} ${outputPath}`, (error) => {
    if (error) {
      console.error(error);
      return res.status(500).send('Conversion failed');
    }

    res.download(outputPath, (err) => {
      fs.unlinkSync(inputPath);
      fs.unlinkSync(outputPath);
    });
  });
});

app.listen(5000, () => console.log('Server running on port 5000'));
