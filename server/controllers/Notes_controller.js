const notes_model = require("../models/Notes");

exports.addNote = (req, res) => {
  const new_note = {
    id: notes_model.note_id++,
    title: req.body.title,
    content: req.body.content
  };

  notes_model.notes_arr.push(new_note);
  res.json(new_note);
};

exports.get_all_notes = (req, res) => {
  res.json(notes_model.notes_arr);
  console.log("All notes array:",notes_model.notes_arr);

};

exports.get_note_by_id = (req, res) => {
  const id = Number(req.params.id);
  const note = notes_model.notes_arr.find(n => n.id === id);

  if (!note) {
    return res.status(404).json({ message: "Note not found!!!" });
  }
  res.json(note);
  console.log(`Note (${req.params.id}):`,note);
};

exports.update_note = (req, res) => {
  const id = Number(req.params.id);
  const index = notes_model.notes_arr.findIndex(n => n.id === id);

  if (index === -1) return res.status(404).json({ message: "Note not found" });

  notes_model.notes_arr[index] = {
    ...notes_model.notes_arr[index],
    ...req.body
  };

  res.json(notes_model.notes_arr[index]);
  console.log(`Uptaded note: (${req.params.id}):`,notes_model.notes_arr[index])
};

exports.delete_note = (req, res) => {
  const id = Number(req.params.id);
  const note = notes_model.notes_arr.find(n => n.id === id);

  if (!note) {
    return res.status(404).json({ message: "Note not found!!!" });
  }

  notes_model.notes_arr = notes_model.notes_arr.filter(n => n.id !== id);

  res.json({ message: "Note deleted" });
  console.log(`Note deleted (${req.params.id})`)
};