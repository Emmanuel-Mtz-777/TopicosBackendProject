import mongoose from '../contracts/mongoContract.js'
import { Schema } from 'mongoose';

const projectSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  status: { type: String, enum: ['not started', 'in progress', 'completed'], default: 'not started' },
  tasks: [{ type: Schema.Types.ObjectId, ref: 'Task' }],
  createdAt: { type: Date, default: Date.now }
});

export const Project = mongoose.model('Project', projectSchema);

export class ProjectModel {

  static async getAll() {
    return await Project.find();
  }

  static async getById(id) {
      return await Project.findById(id);
  }

  static async createProject(projectData) {
    return await Project.create(projectData);
  }

  static async updateProject(id, projectData) {
    return await Project.findByIdAndUpdate(id, projectData, { new: true });
  }

  static async patchProject(id, projectData) {
    return await Project.findByIdAndUpdate(id, { $set: projectData }, { new: true });
  }

  static async deleteProject(id) {
    return await Project.findByIdAndDelete(id);
  }
}
