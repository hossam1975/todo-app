const express = require('express');
const app = express();

app.use(express.json());

// علشان Frontend يقدر يكلم Backend
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', '*');
  res.header('Access-Control-Allow-Methods', '*');
  next();
});

// بيانات مؤقتة في الميموري
let todos = [
  { id: 1, text: 'تعلم OpenShift', done: false },
  { id: 2, text: 'عمل Deploy', done: false },
];

// جيب كل الـ todos
app.get('/api/todos', (req, res) => {
  res.json(todos);
});

// ضيف todo جديد
app.post('/api/todos', (req, res) => {
  const todo = { id: Date.now(), text: req.body.text, done: false };
  todos.push(todo);
  res.json(todo);
});

// احذف todo
app.delete('/api/todos/:id', (req, res) => {
  todos = todos.filter(t => t.id != req.params.id);
  res.json({ ok: true });
});

app.listen(3000, () => console.log('Backend شغال على port 3000'));
