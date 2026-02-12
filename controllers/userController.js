let users = [];
let currentId = 1;

exports.getUsers = (req, res) => {
    res.json(users);
};

exports.createUser = (req, res) => {
    const { name, email, status } = req.body;
    const newUser = { id: currentId++, name, email, status: status || 'Active' };
    users.push(newUser);
    res.status(201).json(newUser);
};

exports.updateUser = (req, res) => {
    const { id } = req.params;
    const { name, email, status } = req.body;
    const userIndex = users.findIndex(u => u.id === parseInt(id));

    if (userIndex !== -1) {
        users[userIndex] = { ...users[userIndex], name, email, status };
        res.json(users[userIndex]);
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

exports.deleteUser = (req, res) => {
    const { id } = req.params;
    users = users.filter(u => u.id !== parseInt(id));
    res.sendStatus(204);
};
