const express = require('express');
const { v4: uuidv4 } = require('uuid');

const app = express();
app.use(express.json());

let users = [];

// ✅ CREATE USER
app.post('/users', (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "Name and email required" });
  }

  const newUser = {
    id: uuidv4(),
    name,
    email
  };

  users.push(newUser);
  res.status(201).json(newUser);
});

// ✅ GET ALL USERS (search + sort)
app.get('/users', (req, res) => {
  let { search, sort, order } = req.query;

  let result = [...users];

  if (search) {
    result = result.filter(user =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (sort) {
    result.sort((a, b) => {
      if (order === 'desc') {
        return b[sort].localeCompare(a[sort]);
      }
      return a[sort].localeCompare(b[sort]);
    });
  }

  res.json(result);
});

// ✅ GET SINGLE USER
app.get('/users/:id', (req, res) => {
  const user = users.find(u => u.id === req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
});

// ✅ UPDATE USER
app.put('/users/:id', (req, res) => {
  const { name, email } = req.body;

  const user = users.find(u => u.id === req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  if (name) user.name = name;
  if (email) user.email = email;

  res.json(user);
});

// ✅ DELETE USER
app.delete('/users/:id', (req, res) => {
  const index = users.findIndex(u => u.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  const deletedUser = users.splice(index, 1);

  res.json({ message: "User deleted", user: deletedUser });
});

// ✅ ROOT
app.get('/', (req, res) => {
  res.send('User API Running 🚀');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
