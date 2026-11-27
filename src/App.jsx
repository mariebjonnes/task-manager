import { useState } from 'react'
import { completeTask, createTask, deleteTask } from './lib/tasks'
import { 
  loadTasks,
  saveTasks,
  isSimulateSaveError,
  setSimulateSaveError,
} from './lib/storage'
import { logInfo, logError } from './lib/logger'
import './App.css'

function App() {
  const [tasks, setTasks] = useState(() => loadTasks())
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')
  const [createdCount, setCreatedCount] = useState(0)
const [errorCount, setErrorCount] = useState(0)
const [simulateError, setSimulateError] = useState(() => isSimulateSaveError())

  function updateTasks(newTasks) {
    saveTasks(newTasks)
    setTasks(newTasks)
  }

  function handleCreate(event) {
    event.preventDefault()
    try {
      const task = createTask({ title, description })
      updateTasks([...tasks, task])
      setCreatedCount((count) => count + 1)
      logInfo(`Task created: ${task.title}`)
      setTitle('')
      setDescription('')
      setError('')
    } catch (error) {
      logError(error.message)
      setErrorCount((count) => count + 1)
      setError(error.message)
    }
  }

  function handleComplete(id) {
    updateTasks(completeTask(tasks, id))
    }
  
  function handleDelete(id) {
    const task = tasks.find((item) => item.id === id)
    updateTasks(deleteTask(tasks, id))
    if (task) {
      logInfo(`Task deleted: ${task.title}`)
    }
  }

  function handleToggleIncident(event) {
    const enabled = event.target.checked
    setSimulateSaveError(enabled)
    setSimulateError(enabled)
  }

  return (
    <main className="app">
      <h1>Task manager</h1>

      <section data-testid="monitoring-panel">
  <h2>Monitorering</h2>
  <p>
    Skapade uppgifter:{' '}
    <span data-testid="monitoring-created">{createdCount}</span>
  </p>
  <p>
    Antal fel: <span data-testid="monitoring-errors">{errorCount}</span>
  </p>
  <label>
    <input
      data-testid="simulate-error"
      type="checkbox"
      checked={simulateError}
      onChange={handleToggleIncident}
    />
    Simulera lagringsfel
  </label>
</section>

      <form onSubmit={handleCreate}>
        <label>
          Titel
            <input 
            data-testid="title-input"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            />
        </label>

        <label>
          Beskrivning
          <textarea
          data-testid="description-input"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          />
        </label>

        <button className="btn btn-create" data-testid="create-task" type="submit">
          Skapa uppgift
        </button>
      </form>

      {error ? <p data-testid="form-error">{error}</p> : null}

      <h2>Uppgifter</h2>
      <ul data-testid="task-list">
        {tasks.map((task) => (
          <li key={task.id} data-testid="task-item">
            <h3>{task.title}</h3>
            <p className="task-description">{task.description}</p>
            <p className="task-status" data-testid="task-status">{task.status}</p>
            <div className="task-actions">
              <button
                className="btn btn-complete"
                data-testid="complete-task"
                type="button"
                onClick={() => handleComplete(task.id)}
              >
                Slutför
              </button>
              <button
                className="btn btn-delete"
                data-testid="delete-task"
                type="button"
                onClick={() => handleDelete(task.id)}
              >
                Ta bort
              </button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App