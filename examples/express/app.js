const express = require('express');
const { router } = require('../../index');

const app = express();

router(app)
  .add(require('./model/user/routes'));

const port = 3000;

app.use((err, _req, res, _next) => {
  res.json({ message: err });
});
app.listen(port, () => {});