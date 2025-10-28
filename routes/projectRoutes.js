import { Router } from "express";
import {ProjectController } from "../controllers/projectController.js";

const projectRouter = Router();

projectRouter.get('/projects', ProjectController.getAll);
projectRouter.get('/projects/:id', ProjectController.getById);
projectRouter.post('/projects', ProjectController.createProject);
projectRouter.put('/projects/:id', ProjectController.updateProject);
projectRouter.patch('/projects/:id', ProjectController.patchProject);
projectRouter.delete('/projects/:id', ProjectController.deleteProject);

export default projectRouter;