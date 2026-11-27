import { describe, expect, it } from 'vitest'
import {
    STATUS,
    completeTask,
    countCompleted,
    createTask,
    deleteTask,
} from './tasks'

describe('createTask', () => {
    it('skapar en uppgift med titel, beskrivning och status Pågående', () => {
        const task = createTask({
            title: 'Lär Vitest', 
            description: 'Skriv enhetstester',
        })

        expect(task.title).toBe('Lär Vitest')
        expect(task.description).toBe('Skriv enhetstester')
        expect(task.status).toBe(STATUS.ONGOING)
        expect(task.id).toBeTruthy()
    })

    it('kan inte skapa en uppgift utan titel', () => {
        expect(() => createTask({ title: '', description: 'Test' })).toThrow(
            'Titel krävs'
        )
    })
})

describe('completeTask', () => {
    it('ändrar status till Slutförd', () => {
        const task = createTask({ title: 'Lär PlayWright' })
        const result = completeTask([task], task.id)

        expect(result[0].status).toBe(STATUS.DONE)
    })
})

describe('deleteTask', () => {
    it('tar bort en uppgift', () => {
        const task = createTask({ title: 'Ta bort mig' })
        const result = deleteTask([task], task.id)

        expect(result).toHaveLength(0)
    })
})

describe ('countCompleted', () => {
    it('räknar slutförda uppgifter korrekt', () => {
        const a = createTask({ title: 'A' })
        const b = createTask({ title: 'B' })
        const tasks = completeTask([a, b], a.id)

        expect(countCompleted(tasks)).toBe(1)
    })
})

