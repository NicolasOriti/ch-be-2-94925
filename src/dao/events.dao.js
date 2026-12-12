import { Event } from '../models/Event.js';

export class EventsDAO {
  static find = async (filter, { skip, limit }) => {
    return await Event.find(filter)
      .populate('createdBy', 'first_name last_name email')
      .skip(skip)
      .limit(limit);
  };

  static findById = async (id) => {
    return await Event.findById(id);
  };

  static create = async (eventData) => {
    return await Event.create(eventData);
  };

  static updateById = async (id, eventData) => {
    return await Event.findByIdAndUpdate(id, eventData, {
      returnDocument: 'after',
      runValidators: true,
    });
  };
}
