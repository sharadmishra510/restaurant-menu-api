import express from 'express';
import cors from 'cors';

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());

app.use(express.json());

let menu = [
  {
    id: 1,
    name: 'Margherita Pizza',
    description: 'Classic pizza with fresh tomatoes, mozzarella, and basil.',
    price: 12.99,
  },
  {
    id: 2,
    name: 'Spaghetti Carbonara',
    description: 'Pasta with creamy egg sauce, pancetta, and pecorino cheese.',
    price: 15.50,
  },
  {
    id: 3,
    name: 'Caesar Salad',
    description: 'Crisp romaine lettuce with croutons, parmesan, and Caesar dressing.',
    price: 9.75,
  },
];


/**
 * @route   
 * @desc    
 */
app.get('/', (req, res) => {
  res.send('Welcome to the Restaurant Menu API! Visit /menu to see the items.');
});

/**
 * @route  
 * @desc    
 */
app.get('/menu', (req, res) => {
  res.json(menu);
});

/**
 * @route   
 * @desc    
 */
app.get('/menu/:id', (req, res) => {
  const itemId = parseInt(req.params.id, 10);
  const item = menu.find((m) => m.id === itemId);

  if (item) {
    res.json(item);
  } else {
    res.status(404).json({ message: 'Menu item not found' });
  }
});

/**
 * @route  
 * @desc   
 */
app.post('/add', (req, res) => {
  const { name, description, price } = req.body;

  if (!name || !description || price === undefined) {
    return res.status(400).json({ message: 'Missing required fields: name, description, price' });
  }

  const newId = menu.length > 0 ? Math.max(...menu.map((m) => m.id)) + 1 : 1;

  const newItem = {
    id: newId,
    name,
    description,
    price: parseFloat(price), 
  };

  menu.push(newItem);

  res.status(201).json(newItem);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

export default app;