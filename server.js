const express = require('express');
const path = require('path');
const jsonServer = require('json-server');

const app = express();
const PORT = process.env.PORT || 3000;

// 1) Shërbe front-end nga folderi public
app.use(express.static(path.join(__dirname, 'public')));

// 2) json-server mbi db.json
const router = jsonServer.router(path.join(__dirname, 'db.json'));
const middlewares = jsonServer.defaults({ static: false });
app.use('/api', middlewares);
app.use('/api', router);

// 3) fallback për SPA
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
