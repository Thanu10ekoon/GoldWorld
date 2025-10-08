const dotenv = require('dotenv');
const app = require('./app');
const { pingDatabase } = require('./config/db');

dotenv.config();

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await pingDatabase();
    app.listen(PORT, () => {
      // eslint-disable-next-line no-console
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Failed to connect to database', error);
    process.exit(1);
  }
}

startServer();
