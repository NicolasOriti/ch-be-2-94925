import { EventsRepository } from "../repositories/events.repository.js";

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
  //Agrego getById
  static getById = async (id) => {
    return await EventsRepository.findById(id);
  };

  static create = async (body, user) => {
    return await EventsRepository.create({ ...body, createdBy: user._id });
  };
}

const buildFilter = ({ status, location, dateFrom, dateTo }) => {
  const filter = {};

  // Agregamos el filtro por estado.
  if (status) filter.status = status;

  if (location) {
    filter.location = { $regex: location, $options: "i" };
  }

  if (dateFrom || dateTo) {
    filter.date = {};
    if (dateFrom) filter.date.$gte = dateFrom;
    if (dateTo) filter.date.$lte = dateTo;
  }
  //Faltaba retronar el objeto construido
  return filter;
};

const buildPagination = ({ page, limit }) => {
  //si el cliente no enviaba page o limit, parseInt(undefined) devolvía NaN
  //Ambos valores deben ser como mínimo 1.
  const pageNumber = Math.max(1, parseInt(page) || 1);
  const limitNumber = Math.max(1, parseInt(limit) || 10);

  return {
    page: pageNumber,
    limit: limitNumber,
    skip: (pageNumber - 1) * limitNumber,
  };
};
