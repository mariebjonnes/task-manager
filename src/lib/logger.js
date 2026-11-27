function timestamp() {
    return new Date().toLocaleTimeString('sv-SE')
}

export function logInfo(message) {
    console.log(`[INFO] ${timestamp()} - ${message}`)
}

export function logError(message) {
    console.error(`[ERROR] ${timestamp()} - ${message}`)
}