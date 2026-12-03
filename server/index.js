import app from './app.js';

const port = process.env.PORT || 7070;

app.listen(port, () => {
  console.log(`Server is listening on http://localhost:${port}`);
});
