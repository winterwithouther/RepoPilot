export const endpoint = '/health'
export const timeoutMs = 5_000

export interface Check {
  result: 'Online' | 'Unavailable'
  detail: string
  duration: number
  at: Date
}

export async function checkHealth(signal: AbortSignal): Promise<Check> {
  const start = performance.now()
  const deadline = AbortSignal.timeout(timeoutMs)
  function finish(result: Check['result'], detail: string): Check {
    return { result, detail, duration: Math.round(performance.now() - start), at: new Date() }
  }

  try {
    const response = await fetch(endpoint, {
      cache: 'no-store',
      credentials: 'omit',
      redirect: 'error',
      signal: AbortSignal.any([signal, deadline]),
    })
    if (response.status !== 200) {
      return finish('Unavailable', `HTTP ${response.status}`)
    }

    const body: unknown = await response.json()
    if (body && typeof body === 'object' && 'status' in body && body.status === 'ok') {
      return finish('Online', '200 OK')
    }
    return finish('Unavailable', 'Invalid response')
  } catch (error) {
    if (signal.aborted) throw error
    if (deadline.aborted) return finish('Unavailable', 'Timed out')
    return finish('Unavailable', error instanceof SyntaxError ? 'Invalid response' : 'No connection')
  }
}
