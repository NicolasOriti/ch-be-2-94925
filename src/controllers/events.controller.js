import { Event } from '../models/Event.js';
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
      // const event = await Event.find();
      res.status(200).json({ message: 'Probando traer un evento por id', req });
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
