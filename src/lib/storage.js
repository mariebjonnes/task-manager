const STORAGE_KEY = 'task-manager.tasks'
const INCIDENT_KEY = 'task-manager.simulateSaveError'

export function loadTasks() {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
}

export function saveTasks(tasks) {
    if (localStorage.getItem(INCIDENT_KEY) === 'true') {
        throw new Error('Failed to save task')
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

export function isSimulateSaveError() {
    return localStorage.getItem(INCIDENT_KEY) === 'true'
}

export function setSimulateSaveError(enabled) {
    localStorage.setItem(INCIDENT_KEY, enabled ? 'true' : 'false')
}