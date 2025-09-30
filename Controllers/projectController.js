const Project = require('../models/Project');

exports.getAll = async (req, res, next) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (err) {
    next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json(project);
  } catch (err) {
    next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const data = { ...req.body };

    if (data.technologies && typeof data.technologies === 'string') {
      data.technologies = JSON.parse(data.technologies);
    }

    if (req.file) {
      data.image = `/uploads/${req.file.filename}`;
    }

    const project = new Project(data);
    await project.save();
    res.status(201).json(project);
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });

    const data = { ...req.body };

    if (data.technologies && typeof data.technologies === 'string') {
      data.technologies = JSON.parse(data.technologies);
    }

    if (req.file) {
      data.image = `/uploads/${req.file.filename}`;
    }

    Object.assign(project, data);
    await project.save();
    res.json(project);
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });

    await project.deleteOne();
    res.json({ message: 'Project deleted successfully' });
  } catch (err) {
    next(err);
  }
};
