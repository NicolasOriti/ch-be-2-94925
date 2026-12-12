import { EventsRepository } from '../repositories/events.repository.js';

export class EventsService {
  static getAll = async (query = {}) => {
    const filter = buildFilter(query);
    const { page, limit, skip } = buildPagination(query);
    const data = await EventsRepository.find(filter, { skip, limit });
    // const total = await EventsRepository.count(filter);

    return {
      data,
      page,
      limit,
      // total, totalPages: Math.ceil(total / limit)
    };
  };

  static create = async (body, user) => {
    return await EventsRepository.create({ ...body, createdBy: user._id });
  };
}

const buildFilter = ({ status, location, dateFrom, dateTo }) => {
  const filter = {};

  if (location) {
    filter.location = { $regex: location, $options: 'i' };
  }

  if (dateFrom || dateTo) {
    filter.date = {};
    if (dateFrom) filter.date.$gte = dateFrom;
    if (dateTo) filter.date.$lte = dateTo;
  }
};

const buildPagination = ({ page, limit }) => {
  const pageNumber = parseInt(page);
  const limitNumber = parseInt(limit);
  return { page: pageNumber, limit: limitNumber, skip: (pageNumber - 1) * limitNumber };
};
