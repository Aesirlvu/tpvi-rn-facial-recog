import AsyncStorage from '@react-native-async-storage/async-storage';
import { Note } from '../types/note';

const NOTES_KEY = 'notes';

export const StorageService = {
  async getNotes(): Promise<Note[]> {
    try {
      const jsonValue = await AsyncStorage.getItem(NOTES_KEY);
      return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (e) {
      console.error('Error reading notes:', e);
      return [];
    }
  },

  async saveNote(note: Note): Promise<void> {
    try {
      const notes = await this.getNotes();
      const newNotes = [note, ...notes];
      await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(newNotes));
    } catch (e) {
      console.error('Error saving note:', e);
    }
  },

  async updateNote(updatedNote: Note): Promise<void> {
    try {
      const notes = await this.getNotes();
      const newNotes = notes.map((n) => (n.id === updatedNote.id ? updatedNote : n));
      await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(newNotes));
    } catch (e) {
      console.error('Error updating note:', e);
    }
  },

  async deleteNote(id: string): Promise<void> {
    try {
      const notes = await this.getNotes();
      const newNotes = notes.filter((n) => n.id !== id);
      await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(newNotes));
    } catch (e) {
      console.error('Error deleting note:', e);
    }
  },
};
