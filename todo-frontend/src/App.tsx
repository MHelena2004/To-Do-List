import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import './App.css';


function App() {
  return (
    <>
      <h1>To-Do List</h1>
      <TaskForm />
      <TaskList />
    </>
  );
}

export default App;
