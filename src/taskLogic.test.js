import { describe, expect, it } from 'vitest'
import {
    STATUS,
    completeTask,
    createTask,
    deleteTask,
    countCompleted
} from './taskLogic'

describe('taskLogic', () => {
    it('Skapar en uppgift med rätt information', () => {
        const result = createTask('Learn Vitest', 'Skriv tester')

        expect(result.ok).toBe(true)
        expect(result.task.title).toBe('Learn Vitest')
        expect(result.task.description).toBe('Skriv tester')
        expect(result.task.status).toBe(STATUS.ONGOING)
    })

    it('Skapar inte en uppgift utan titel', () => {
        const result = createTask('', 'Saknar titel')
        expect(result.ok).toBe(false)
        expect(result.error).toBe('Title is required')
    })

    it('Ändrar status till slutförd', () => {
        const created = createTask('Task A', 'Desc').task
        const updated = completeTask([created], created.id)
        expect(updated[0].status).toBe(STATUS.DONE)
    })

    it('Tar bort en uppgift', () => {
        const task = createTask('Ta bort mig', '').task
        const remaining = deleteTask([task], task.id)
        expect(remaining).toHaveLength(0)
    })

    it('Räknar antal slutförda uppgifter korrekt', () => {
        const a = createTask('A', '').task
        const b = createTask('B', '').task
        const tasks = completeTask([a, b], a.id)
        expect(countCompleted(tasks)).toBe(1)
    })

    it('Hanterar en tom titel med bara mellanslag', () => {
        const result = createTask('   ', 'Ogiltig')
        expect(result.ok).toBe(false)
    })

    it('Trimmar titel och beskrivning', () => {
        const result = createTask('  Hej  ', '  värld  ')
        expect(result.ok).toBe(true)
        expect(result.task.title).toBe('Hej')
        expect(result.task.description).toBe('värld')
    })

    it('Låter övriga uppgifter vara oförändrade när en uppgift markeras som slutförd', () => {
        const a = createTask('A', '').task
        const b = createTask('B', '').task
        const updated = completeTask([a, b], a.id)
        expect(updated[1].status).toBe(STATUS.ONGOING)
    })
})
