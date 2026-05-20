import { Router } from 'express';
import { createUser, getUsers } from '../controllers/users.controllers.js';

const routes: Router = Router();
routes.post('/users', createUser);
routes.get('/userss', getUsers);

export default routes;
