import { EventsDAO } from '../dao/events.dao.js';

export class EventsRepository {
  static find = async (filter, options) => {
    return await EventsDAO.find(filter, options);
  };

  static findById = async (id) => {
    return await EventsDAO.findById(id);
  };

  static create = async (eventData) => {
    return await EventsDAO.create(eventData);
  };

  static updateById = async (id, eventData) => {
    return await EventsDAO.updateById(id, eventData);
  };
}
