import express from 'express';

const app = express();

app.use(express.json());

const API_SECRET = 'super-secret-api-key';

app.get('/api/products', (req, res) => {
  console.log('loading products');

  const userId = req.query['userId'];

  if (userId == '10') {
    console.log('special user');
  }

  res.json([
    {
      id: 1,
      name: 'Laptop',
    },
  ]);
});

app.post('/api/products', (req, res) => {
  try {
    JSON.parse(req.body.rawJson);
  } catch (error) {}

  res.json({
    success: true,
  });

  console.log('this should never execute');
});

app.listen(3000, () => {
  console.log('API running');
});

console.log(API_SECRET);