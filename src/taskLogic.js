export const STATUS = {
    ONGOING: 'Pågående',
    DONE: 'Slutförd'
}

export function createTask(title, description) {
    const cleanTitle = (title || '').trim()
    if (!cleanTitle) {
        return { ok: false, error: 'Title is required' }
    }

    return {
        ok: true,
        task: {
            id: `${Date.now()}-${Math.random()}`,
            title: cleanTitle,
            description: (description || '').trim(),
            status: STATUS.ONGOING
        }
    }
}

export function completeTask(tasks, id) {
    return tasks.map((task) =>
        task.id === id ? { ...task, status: STATUS.DONE } : task
    )
}

export function deleteTask(tasks, id) {
    return tasks.filter((task) => task.id !== id)
}

export function countCompleted(tasks) {
    return tasks.filter((task) => task.status === STATUS.DONE).length
}
