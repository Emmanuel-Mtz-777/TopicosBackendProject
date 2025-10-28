import { ProjectModel } from "../models/projectModel.js";

export class ProjectController {
    static async getAll(req, res) {
        try {
            const projects = await ProjectModel.getAll();
            if (!projects || projects.length === 0) {
                return res.status(404).json({ error: 'No projects found' });
            }
            res.status(200).json(projects);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    static async getById(req, res) {
        const {id}= req.params;
        try {
            const project = await ProjectModel.getById(id);
            if (project) {
                res.status(200).json(project);
            } else {
                res.status(404).json({ error: 'Project not found' });
            }   
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    static async createProject(req, res) {
        const projectData = req.body;
        try {
            const newProject = await ProjectModel.createProject(projectData);
            res.status(201).json(newProject);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    static async updateProject(req, res) {
        const { id } = req.params;
        const projectData = req.body;
        try {
            const updatedProject = await ProjectModel.updateProject(id, projectData);
            if (updatedProject) {
                res.status(200).json(updatedProject);
            } else {
                res.status(404).json({ error: 'Project not found' });
            }
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    static async patchProject(req, res) {
        const { id } = req.params;
        const projectData = req.body;
        try {
            const patchedProject = await ProjectModel.patchProject(id, projectData);
            if (patchedProject) {
                res.status(200).json(patchedProject);
            } else {
                res.status(404).json({ error: 'Project not found' });
            }
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    static async deleteProject(req, res) {
        const { id } = req.params;
        try {
            await ProjectModel.deleteProject(id);
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}