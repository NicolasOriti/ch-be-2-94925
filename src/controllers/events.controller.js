import mongoose from 'mongoose';
import { EventsService } from '../services/eventsServices.js';

export class EventsController {
  static getAll = async (req, res) => {
    try {
      const events = await EventsService.getAll(req.query);
      res.status(200).json(events);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };

static getById = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        status: 'error',
        message: 'Id de evento invalido'
      });
    }

    const event = await EventsService.getById(req.params.id);
    if (!event) {
      return res.status(404).json({
        status: 'error',
        message: 'Evento no encontrado'
      });
    }

    res.status(200).json({
      status: 'success',
      payload: event
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

  static create = async (req, res) => {
    try {
      const event = await EventsService.create(req.body, req.user);
      res.status(201).json({ status: 'success', payload: event });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };
}
