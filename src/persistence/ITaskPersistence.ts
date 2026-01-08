export interface ITaskPersistence extends Document  {
  _id: string;
  title: string;
  completed: boolean;
}