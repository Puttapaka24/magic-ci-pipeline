const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send('<h1>🔮 The Magic App is Running inside Docker! 🔮</h1>');
});

app.listen(PORT, () => {
    console.log(`App is listening on port ${PORT}`);
});