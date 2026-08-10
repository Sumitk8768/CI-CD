import Note from '../models/note.model.js';

class NotesDAO {
    async create(noteData) {
        return Note.create(noteData);
    }

    async getAll() {
        return Note.find().sort({ createdAt: -1 });
    }

    async getById(id) {
        return Note.findById(id);
    }

    async updateById(id, updateData) {
        return Note.findByIdAndUpdate(id, updateData, {
            new: true,
            runValidators: true
        });
    }

    async deleteById(id) {
        return Note.findByIdAndDelete(id);
    }
}

export default NotesDAO;
