import { useEffect, useState } from 'react'
import { completeTask, createTask, deleteTask } from './taskLogic'
import { logError, logInfo } from './logger'
import { loadTasks, saveTasks } from './storage'

function App() {
    const [tasks, setTasks] = useState([])
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [createdCount, setCreatedCount] = useState(0)
    const [errorCount, setErrorCount] = useState(0)
    const [simulateError, setSimulateError] = useState(false)

    useEffect(() => {
        setTasks(loadTasks())
    }, [])

    function persists(nextTasks) {
        if (simulateError) {
            throw new Error('Failed to save task')
        }
        saveTasks(nextTasks)
        setTasks(nextTasks)
    }

    function handleCreate(e) {
        e.preventDefault()

        const result = createTask(title, description)
        if (!result.ok) {
            logError(result.error)
            setErrorCount(errorCount + 1)
            return
        }

        try {
            const nextTask = [result.task, ...tasks]
            persists(nextTask)
            logInfo(`Task created: "${result.task.title}"`)
            setCreatedCount((n) => n + 1)
            setTitle('')
            setDescription('')
        } catch (error) {
            logError('Failed to save task')
            setErrorCount((n) => n + 1)
        }
    }

    function handleComplete(id) {
        try {
            const nextTasks = completeTask(tasks, id)
            persists(nextTasks)
            logInfo('Task completed')
        } catch (error) {
            logError('Failed to save task')
            setErrorCount((n) => n + 1)
        }
    }

    function handleDelete(id) {
        const task = tasks.find((t) => t.id === id)
        try {
            const nextTasks = deleteTask(tasks, id)
            persists(nextTasks)
            logInfo(`Task deleted: "${task?.title || ''}"`)
        } catch (error) {
            logError('Failed to save task')
            setErrorCount((n) => n + 1)
        }
    }

    return (
        <div className="page">
            <header className="header">
                <div className="logo">Vad ska vi göra idag?</div>
            </header>

            <section className="board monitor">
                <h2>Monitorering</h2>
                <p>Skapade uppgifter: {createdCount}</p>
                <p>Antal fel: {errorCount}</p>
                <label className="simulate">
                    <input
                        type="checkbox"
                        checked={simulateError}
                        onChange={(e) => setSimulateError(e.target.checked)}
                    />
                    Simulera fel (kan inte spara)
                </label>
            </section>

            <section className="board">
                <h1>Skapa en ny uppgift</h1>
                <form onSubmit={handleCreate}>
                    <input
                        data-testid="title-input"
                        placeholder="Titel"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                    <textarea
                        data-testid="description-input"
                        placeholder="Beskrivning"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                    <button data-testid="create-button" type="submit">
                        Skapa uppgift
                    </button>
                </form>
            </section>

            <section className="board">
                <h2>Uppgifter</h2>
                {tasks.length === 0 && (
                    <p className="muted">Inga uppgifter ännu.</p>
                )}
                <ul data-testid="task-list">
                    {tasks.map((task) => (
                        <li
                            key={task.id}
                            data-testid="task-item"
                            className="task-item"
                        >
                            <strong>{task.title}</strong>
                            <p className="muted">{task.description}</p>
                            <p data-testid="task-status">
                                Status: {task.status}
                            </p>
                            <div className="actions">
                                <button
                                    data-testid="complete-button"
                                    onClick={() => handleComplete(task.id)}
                                >
                                    Markera som slutförd
                                </button>
                                <button
                                    className="secondary"
                                    data-testid="delete-button"
                                    onClick={() => handleDelete(task.id)}
                                >
                                    Ta bort
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    )
}
export default App
