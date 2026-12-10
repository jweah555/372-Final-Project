import {createCard, getAllUsers, getAllCards, getCardsByUserId,  getCardsByUserIdAndLanguage, updateCard, updateUser, deleteCard, deleteUser} from '../modules/userCards.js';


function createHttpError(statusCode, message) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}



async function createCardController(req, res, next) {
    try {
        const {user_id, phrase, translation, language } = req.body;
        if(!user_id || !phrase || !translation || !language) {
            return next(createHttpError(400, 'You may be missing a field'))
        }

        const card = await createCard(user_id, phrase, translation, language)
        res.status(201).json(card)
    } catch (error) {

    }
}


// async function createUserController(req, res, next) {
//     try {
//         const {first_name, last_name , language, user_name, password } = req.body;
//         if(!first_name || !last_name || !langauge || !user_name || !password) {
//             return next(createHttpError(400, 'You may be missing a field'))
//         }

//         const user = await createUser(first_name, last_name , language, user_name, password)
//         res.status(201).json(user)
//     } catch (error) {

//     }
// }



async function getAllCardsController(req, res, next) {
    try {
        let cards = await getAllCards();
        res.status(200).json(cards)
    } catch (error) {
        next(error)
    }
}

async function getAllUsersController(req, res, next) {
    try {
        let cards = await getAllUsers();
        res.status(200).json(cards)
    } catch (error) {
        next(error)
    }
}

async function updateCardController(req, res, next) {
     try {

        const {id} = req.params;

        const {phrase, translation, language} = req.body;
        if(!phrase || !translation || !language) {
            return next(createHttpError(400, 'You may be missing a field'))
        }
        const card = await updateCard(id, phrase, translation, language);
        res.status(201).json(card)
    } catch (error) {

    }
}

async function updateUserController(req, res, next) {
     try {
        const {id} = req.params;
        const {first_name, last_name, language} = req.body;
        if(!id || !first_name || !last_name || !language) {
            return next(createHttpError(400, 'You may be missing a field'))
         }
        const user = await updateUser(first_name, last_name, language, id);
        res.status(201).json(user)
    } catch (error) {

    }
}

async function getAllCardsByUserIdController(req, res, next) {
     try {
        const {id} = req.params;

        if(!id) {
            return next(createHttpError(400, 'You may be missing a field'))
        }
        const card = await getCardsByUserId(id)
        res.status(201).json(card)
    } catch (error) {

    }
}

async function getCardsByIdAndLanguageController(req, res, next) {
     try {
        const {language, user_id} = req.params;

        if(!language || !user_id) {
            return next(createHttpError(400, 'You may be missing a field'))
        }
        const card = await getCardsByUserIdAndLanguage(language, user_id)
        res.status(201).json(card)
    } catch (error) {

    }
}

async function deleteCardController(req, res, next) {
    try {
        const {id} = req.params;
        const card = await deleteCard(id);

        res.status(200).json(`Card with id ${id} deleted`);

    } catch (error) {
        
    }
}

async function deleteUserController(req, res, next) {
    try {
        const {id} = req.params;
        
        const user = await deleteUser(id);

        res.status(200).json(`User with id ${id} deleted`);

    } catch (error) {
        next(error)
    }
}



export {
    // createUserController,
    createCardController,
    getAllCardsController,
    getAllUsersController,
    updateCardController,
    updateUserController,
    getAllCardsByUserIdController,
    getCardsByIdAndLanguageController,
    deleteCardController,
    deleteUserController
}
