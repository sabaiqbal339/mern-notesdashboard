import express from 'express';
import { createNotes, getAllNotes, updatedNotes, deleteNotes, getNoteByID } from '../controllers/notesController.js';

const router = express.Router();

router.get('/',getAllNotes);

router.get('/:id',getNoteByID);

router.post('/',createNotes)

router.put('/:id',updatedNotes)

router.delete('/:id',deleteNotes);

export default router;