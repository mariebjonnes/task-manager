export const STATUS = {
    ONGOING: 'Pågående',
    DONE: 'Slutförd',
}

export function createTask({ title, description }) {
    const trimmed = title?.trim()
    if (!trimmed) {
        throw new Error('Titel krävs')
    }

    return {
        id: crypto.randomUUID(),
        title: trimmed,
        description: (description ?? '').trim(),
        status: STATUS.ONGOING,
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