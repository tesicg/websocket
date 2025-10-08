import { ref, onMounted, onUnmounted } from 'vue'
import type { Ref } from 'vue'

export function useWebSocket<T>(url: string) {
    const data: Ref<T | null> = ref(null)
    const logs: Ref<string[]> = ref([])
    const ws = ref<WebSocket | null>(null)

    const connect = () => {
        const protocol = window.location.protocol === 'https:' ? 'wss' : 'ws'
        const wsUrl = `${protocol}://${window.location.host}${url}`

        ws.value = new WebSocket(wsUrl)

        ws.value.onopen = () => {
            logs.value.push('WebSocket connection established.')
        }

        ws.value.onmessage = (event) => {
            try {
                console.log('event.data =', event.data)
                const message = JSON.parse(event.data)
                console.log('message =', message)
                logs.value.push(`[${new Date().toLocaleTimeString()}] Received: ${event.data}`)

                if (message.type === 'initial-data' || message.type === 'db-update') {
                    data.value = message.payload
                }
            } catch (error) {
                logs.value.push(`Error parsing message: ${event.data}`)
            }
        }

        ws.value.onclose = () => {
            logs.value.push('WebSocket connection closed. Reconnecting...')
            setTimeout(connect, 3000) // Attempt to reconnect after 3 seconds
        }

        ws.value.onerror = (error) => {
            logs.value.push(`WebSocket error: ${error}`)
        }
    }

    onMounted(() => {
        connect()
    })

    onUnmounted(() => {
        if (ws.value) {
            ws.value.close()
        }
    })

    return { data, logs }
}
