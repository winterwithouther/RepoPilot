import '@testing-library/jest-dom/vitest'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import App from './App'

function mount() {
  const client = new QueryClient()
  render(<QueryClientProvider client={client}><App /></QueryClientProvider>)
  return within(screen.getByRole('status'))
}

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

it('checks the public endpoint and waits for a valid reply before showing Online', async () => {
  const request = Promise.withResolvers<Response>()
  const fetch = vi.fn().mockReturnValue(request.promise)
  vi.stubGlobal('fetch', fetch)
  const status = mount()

  expect(status.getByText('Checking')).toBeVisible()
  expect(screen.getByRole('button', { name: 'Refresh' })).toBeDisabled()
  expect(fetch).toHaveBeenCalledWith('/health', expect.objectContaining({
    cache: 'no-store', credentials: 'omit', redirect: 'error',
  }))

  request.resolve(Response.json({ status: 'ok' }))
  expect(await status.findByText('Online')).toBeVisible()
  expect(screen.getByText('200 OK')).toBeVisible()
})

it.each([
  [503, '{"status":"ok"}', 'HTTP 503'],
  [201, '{"status":"ok"}', 'HTTP 201'],
  [200, '{"status":"error"}', 'Invalid response'],
  [200, 'null', 'Invalid response'],
  [200, '<html>', 'Invalid response'],
] as const)('rejects HTTP %i with body %s', async (code, body, detail) => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(body, { status: code })))
  expect(await mount().findByText('Unavailable')).toBeVisible()
  expect(screen.getByText(detail)).toBeVisible()
})

it('aborts a stalled request at the five-second deadline', async () => {
  const deadline = new AbortController()
  const timeout = vi.spyOn(AbortSignal, 'timeout').mockReturnValue(deadline.signal)
  vi.stubGlobal('fetch', (_url: string, { signal }: RequestInit) =>
    new Promise((_, reject) => signal!.addEventListener('abort', () => reject(signal!.reason))),
  )
  const status = mount()
  expect(timeout).toHaveBeenCalledWith(5000)
  deadline.abort()
  expect(await status.findByText('Unavailable')).toBeVisible()
  expect(screen.getByText('Timed out')).toBeVisible()
})

it('recovers on manual refresh and keeps the failed check in history', async () => {
  const fetch = vi.fn()
    .mockRejectedValueOnce(new TypeError('connection refused'))
    .mockResolvedValueOnce(Response.json({ status: 'ok' }))
  vi.stubGlobal('fetch', fetch)
  const status = mount()
  expect(await status.findByText('Unavailable')).toBeVisible()
  fireEvent.click(screen.getByRole('button', { name: 'Refresh' }))
  expect(await status.findByText('Online')).toBeVisible()
  const rows = screen.getAllByRole('row')
  expect(rows[1]).toHaveTextContent('200 OK')
  expect(rows[2]).toHaveTextContent('No connection')
  expect(fetch).toHaveBeenCalledTimes(2)
})

it('checks every 30 seconds, keeps five results and pauses when switched off', async () => {
  vi.useFakeTimers()
  const fetch = vi.fn(async () => Response.json({ status: 'ok' }))
  vi.stubGlobal('fetch', fetch)
  mount()
  const tick = (ms: number) => act(async () => { await vi.advanceTimersByTimeAsync(ms) })
  await tick(100)
  for (let n = 0; n < 5; n++) await tick(30100)
  expect(fetch).toHaveBeenCalledTimes(6)
  expect(screen.getAllByText('200 OK')).toHaveLength(5)

  fireEvent.click(screen.getByRole('switch'))
  expect(screen.getByRole('switch')).not.toBeChecked()
  await tick(60000)
  expect(fetch).toHaveBeenCalledTimes(6)
})
