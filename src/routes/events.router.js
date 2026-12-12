import { Router } from 'express';

import { passportAuth } from '../middlewares/passport.middleware.js';
import { authorizeRoles } from '../middlewares/authorize.middleware.js';
import { EventsController } from '../controllers/events.controller.js';

const router = Router();

const canManageEvents = [passportAuth('current'), authorizeRoles('organizer', 'admin')];

router.get('/', EventsController.getAll);
router.get('/:id', EventsController.getById);
router.post('/', ...canManageEvents, EventsController.create);
// router.put('/:id', ...canManageEvents, EventsController.update);
// router.patch('/:id/status', ...canManageEvents, EventsController.changeStatus);

export default router;
