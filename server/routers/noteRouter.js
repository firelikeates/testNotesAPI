const express = require('express');
const router = express.Router();

const notes_Controller = require('../controllers/Notes_controller');

router.post('/', notes_Controller.addNote);
router.get('/', notes_Controller.get_all_notes);
router.get('/:id', notes_Controller.get_note_by_id);
router.put('/:id', notes_Controller.update_note);
router.delete('/:id', notes_Controller.delete_note);

module.exports = router;