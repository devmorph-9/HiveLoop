import { Router } from "express";
import { createUser, getUsers } from "../controllers/users.controllers.js";
import { loginUser, registerUser } from "../controllers/auth.controllers.js";

const routes: Router = Router();
routes.post("/users", createUser);
routes.get("/userss", getUsers);

routes.post("/register", registerUser);
routes.get("/verify-email", verifyEmail);
routes.post("/login", loginUser);

export default routes;
