import { useState, useContext } from 'react';
import { TodoContext } from '../context/TodoContext';

function Home() {
  /*
    useContext:
    - Access shared data and functions from TodoProvider
  */
  const { /*todos,*/ addTodo } = useContext(TodoContext);

  /*
   * Local state for each of the input field
   */
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [completed, setCompleted] = useState(false);

  /**
   * Handle our form submission
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple validation: don't allow empty title
    if (title.trim() === '') {
      alert('Title must not be empty');
      // Exit function handleSubmit
      return;
    }

    // TODO: Add todo into global context
    addTodo({
      id: Date.now(),
      title,
      description,
      completed,
    });

    /*
    {
      title: "Task 1",
      description: "This is a description",
      completed: true
    }
    */

    // Clear input fields after submission
    setTitle('');
    setDescription('');
    setCompleted(false);
  };

  return (
    <div>
      <h1 className="font-bold text-lg mb-5">Add Todo</h1>
      <form className="space-y-4" onSubmit={handleSubmit}>
        {/* Title input */}
        <div>
          <label className="font-regular block">Title</label>
          <input
            type="text"
            className="input w-full"
            placeholder="Type here"
            value={title}
            required
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        {/* Description Input */}
        <div>
          <label className="block">Description</label>
          <textarea
            className="textarea w-full"
            placeholder="Add your task description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
        </div>

        {/* Checkbox */}
        <div>
          <label className="label">
            <input
              type="checkbox"
              className="checkbox checkbox-sm"
              checked={completed}
              onChange={(e) => setCompleted(e.target.checked)}
            />
            Mark as complete
          </label>
        </div>

        {/* Submit Button */}
        <div>
          <button type="submit" className="btn btn-primary">
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}

export default Home;
