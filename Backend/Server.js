import App from './src/App.js';
import dotenv from './Config/env.config.js';
import connectedToDB from "./Config/DB/db.js";

connectedToDB();

App.listen(dotenv.PORT, () => console.log(`Server is running on port ${dotenv.PORT}`));