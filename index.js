const express = require('express');
const cors = require('cors');
const userController = require('./controllers/userController');

const app = express();
const PORT = 4001;

app.use(cors());
app.use(express.json());

app.get('/users', userController.getUsers);
app.post('/users', userController.createUser);
app.put('/users/:id', userController.updateUser);
app.delete('/users/:id', userController.deleteUser);

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT} (accessible via localhost and IP)`);
});
