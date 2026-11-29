export function formatLog(level, message) {
    const time = new Date().toISOString('sv-SE')
    return `[${level}] ${time} - ${message}`
}

export function logInfo(message) {
    const line = formatLog('INFO', message)
    console.log(line)
    return line
}

export function logError(message) {
    const line = formatLog('ERROR', message)
    console.error(line)
    return line
}
