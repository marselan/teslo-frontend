export { }

declare global {
    interface Window {
        webkit?: {
            messageHandlers?: {
                swift?: {
                    postMessage(message: string): void
                }
            }
        }
    }
}