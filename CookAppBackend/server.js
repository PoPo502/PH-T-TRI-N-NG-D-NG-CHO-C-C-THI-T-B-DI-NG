const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Serve static files (videos, images, etc.) from public/
app.use(express.static('public'));

// Main API Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api', require('./routes/api'));

// Basic test route
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to CookApp Backend API!' });
});

// Sync database and start server
sequelize.sync({ force: false }).then(() => {
    console.log('Database connected and synced.');
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
}).catch(err => {
    console.error('Failed to sync database:', err);
});
