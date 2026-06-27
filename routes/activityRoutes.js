const express = require('express');
const { Activity } = require('../models');

const router = express.Router();

router.get('/', async (req, res) => {
  const activities = await Activity.findAll({ order: [['id', 'DESC']] });
  res.json(activities);
});

router.post('/', async (req, res) => {
  const { title, client, owner, dueDate, dueTime, channel, priority, status, nextStep } = req.body;

  if (!title || !client || !owner || !dueDate || !dueTime || !channel || !priority || !status || !nextStep) {
    return res.status(400).json({ message: 'Todos los campos de la actividad son requeridos' });
  }

  const activity = await Activity.create({
    title,
    client,
    owner,
    dueDate,
    dueTime,
    channel,
    priority,
    status,
    nextStep,
  });

  return res.status(201).json(activity);
});

module.exports = router;
