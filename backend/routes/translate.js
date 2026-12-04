import {Router} from 'express';

import {
    createCardController,
    getAllCardsController,
    getAllUsersController,
    updateCardController,
    // createUserController,
    getAllCardsByUserIdController,
    getCardsByIdAndLanguageController,
    updateUserController,
    deleteCardController,
    deleteUserController
} from '../controllers/userCards.js'

const router = Router();

router.get('/', getAllCardsController);
router.post('/', createCardController);
router.get('/users',  getAllUsersController)
router.put('/:id',updateCardController)
// router.post('/createUser', createUserController)
router.get('/:id/getUserCards',getAllCardsByUserIdController)
router.get('/:language/:user_id', getCardsByIdAndLanguageController)
router.put('/updateUser/:id', updateUserController)
router.delete('/card/:id', deleteCardController);
router.delete('/user/:id',  deleteUserController);





export default router;