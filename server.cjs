const express = require('express');
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(bodyParser.json());

// Simple CORS middleware to allow Vite dev server to call this API
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

app.post('/api/users', (req, res) => {
  const dataDir = path.join(__dirname, 'src', 'database');
  const filePath = path.join(dataDir, 'userdata.json');

  // Ensure directory exists
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  const user = {
    fullName: req.body.fullName || '',
    email: req.body.email || '',
    password: req.body.password || '',
    createdAt: new Date().toISOString()
  };

  // Read existing data (simple beginner approach)
  let arr = [];
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf8');
      arr = JSON.parse(raw || '[]');
    }
  } catch (err) {
    arr = [];
  }

  arr.push(user);

  try {
    fs.writeFileSync(filePath, JSON.stringify(arr, null, 2), 'utf8');
    res.json({ ok: true, message: 'User saved' });
  } catch (err) {
    res.status(500).json({ ok: false, error: 'Could not write file' });
  }
});

app.listen(PORT, () => {
  console.log(`Simple server listening on http://localhost:${PORT}`);
});
