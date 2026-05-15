const app = require('./app');
const db = require('./config/db');

const PORT = process.env.PORT || 3001;

db.connect();

app.listen(PORT, () => {
  console.log(`backend en http://localhost:${PORT}`);
});
