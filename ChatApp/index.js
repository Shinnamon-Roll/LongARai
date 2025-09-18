const express = require('express');
const app = express();

app.use(express.json());

let users = [
  { id : 1, name : 'oat'},
  { id : 2, name : 'Shinnamon'},
];

app.get('/users', (req, res) => {
  res.json(users);
});

app.get('/users/:id', (req, res) => {
  const id = Number(req.params.id);
  const user = users.find(u => u.id === id);
  if (!user) return res.status(404).json({error : 'User nto found'});
  res.json(user);
})

app


app.listen(3000, () => console.log('Server running on http://localhost:3000'));
