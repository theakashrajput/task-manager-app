import express from 'express';
import cors from 'cors';
import corsConfig from '../Config/Cors.config.js';

const App = express();

App.use(cors(corsConfig));
App.use(express.urlencoded({ extended: true }));
App.use(express.json());


export default App;