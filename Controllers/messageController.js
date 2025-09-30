const Message = require('../models/Message');

exports.create = async (req, res, next) => {
  try {
    const m = new Message(req.body);
    await m.save();
    res.status(201).json({ message: 'Message received' });
  } catch (err) { next(err); }
};

exports.getAll = async (req, res, next) => {
  try { 
    res.json(await Message.find().sort({ createdAt: -1 }));
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try { 
    const m = await Message.findById(req.params.id);
    if (!m) return res.status(404).json({ message: 'Not found' });
    await m.deleteOne(); 
    res.json({ message: 'Deleted' }); 
  } catch (err) {
    next(err); 
  }
};
