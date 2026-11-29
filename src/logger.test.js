import { describe, expect, it } from 'vitest'
import { formatLog } from './logger'

describe('logger', () => {
    it('skapar loggrad med nivå och meddelande', () => {
        const line = formatLog('INFO', 'Task created: "Learn Vitest"')

        expect(line).toContain('[INFO]')
        expect(line).toContain('Task created: "Learn Vitest"')
    })
})
