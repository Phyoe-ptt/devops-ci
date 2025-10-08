const express = require('express');
const app = express();

app.get('/', (req, res) => res.json({ ok: true, message: 'Hello CI!' }));

// default 8080; override with PORT if needed
const port = Number(process.env.PORT) || 8080;

if (require.main === module) {
  app.listen(port, () => console.log(`Server listening on ${port}`));
}

module.exports = app;
