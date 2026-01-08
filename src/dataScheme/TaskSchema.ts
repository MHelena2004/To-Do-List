import mongoose, { Document, Schema } from 'mongoose';
import { ITaskPersistence } from '../persistence/ITaskPersistence';

const TaskSchema: Schema = new Schema(
  {
    title: {
      type: String,
      required: true
    },
    completed: {
      type: Boolean,
      default: false
    }
  },

);

export const TaskModel = mongoose.model<ITaskPersistence & Document>(
  'Task',
  TaskSchema
);

