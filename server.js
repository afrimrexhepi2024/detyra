const express = require('express');
const path = require('path');
const jsonServer = require('json-server');

const app = express();
const PORT = process.env.PORT || 3000;

// 1) Frontend static files
app.use(express.static(path.join(__dirname, 'public')));

// 2) API me json-server
const router = jsonServer.router(path.join(__dirname, 'db.json'));
app.use('/api', router);

// 3) SPA fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
