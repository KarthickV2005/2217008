import express from 'express';
import postrouter from '../controller/postController.js';
import getrouter from '../controller/getController.js';

const router = express.Router();

router.post('/postuser',postrouter);
router.get('/getuser',getrouter);

export default router;