import { Router } from 'express';

import { getTemperature } from './controller.ts';

const router = Router();

router.get('/temperature', getTemperature);

router.get('/temperature/:id', getTemperature);

export default router;
