const express = require('express');
const { hrResignation } = require('../models/hrResignationModel');
const { employeeResignation } = require('../models/employeeResignatationModel');
const router = express.Router();

// Create Resignation (specify type in body)
router.post('/', async (req, res) => {
  try {
    const { type, ...resignationData } = req.body;
    let Model;

    if (type === 'hr') Model = hrResignation;
    else if (type === 'employee') Model = employeeResignation;
    else return res.status(400).json({ message: 'Invalid type' });

    const newResignation = new Model(resignationData);
    await newResignation.save();
    res.status(201).json(newResignation);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get All Resignations (concatenated from both models)
router.get('/', async (req, res) => {
  try {
    const [hrResignations, employeeResignations] = await Promise.all([
      hrResignation.find(),
      employeeResignation.find()
    ]);

    const allResignations = hrResignations.concat(employeeResignations);
    res.json(allResignations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update Resignation by _id (search in both models)
router.put('/:_id', async (req, res) => {
  try {
    const { _id } = req.params;
    const [hrResignations, employeeResignations] = await Promise.all([
      hrResignation.find(),
      employeeResignation.find()
    ]);

    const allResignations = hrResignations.concat(employeeResignations);
    const found = allResignations.find(resignation => resignation._id.toString() === _id);

    if (!found) return res.status(404).json({ message: 'Resignation not found' });

    const Model = hrResignations.find(resignation => resignation._id.toString() === _id)
      ? hrResignation
      : employeeResignation;

    const updatedResignation = await Model.findByIdAndUpdate(_id, req.body, { new: true });
    res.json(updatedResignation);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete Resignation by _id (search in both models)
router.delete('/:_id', async (req, res) => {
  try {
    const { _id } = req.params;
    const [hrResignations, employeeResignations] = await Promise.all([
      hrResignation.find(),
      employeeResignation.find()
    ]);

    const allResignations = hrResignations.concat(employeeResignations);
    const found = allResignations.find(resignation => resignation._id.toString() === _id);

    if (!found) return res.status(404).json({ message: 'Resignation not found' });

    const Model = hrResignations.find(resignation => resignation._id.toString() === _id)
      ? hrResignation
      : employeeResignation;

    await Model.findByIdAndDelete(_id);
    res.json({ message: 'Resignation deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
