
require('dotenv').config();

const db = require('./database/db');
const { createApp } = require('./src/app');

const app = createApp(db);

const PORT = process.env.PORT || 5000;

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
}

module.exports = app;
