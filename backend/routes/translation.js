import { Router } from 'express';
import {translateController} from '../controllers/translate.js';

const router = Router();
router.post('/', translateController)

export default router;