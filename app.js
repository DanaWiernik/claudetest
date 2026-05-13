const express = require('express');
const app = express();

// שלב 1: מציג את הקובץ שיצרת ב-public
app.use(express.static('public'));

// שלב 2: דף אודות
app.get('/about', (req, res) => {
  res.send('This is the about page');
});

// שלב 3: מחזיר שעה בפורמט JSON
app.get('/api/time', (req, res) => {
  res.json({ time: new Date().toLocaleTimeString() });
});

// שלב 4: ברכה אישית לפי שם
app.get('/api/greeting', (req, res) => {
  const name = req.query.name || 'World';
  res.json({ greeting: `Hello, ${name}!` });
});

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});