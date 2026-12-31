import { useState } from 'react'
import {
  Activity, Clock3, History, Monitor, Moon, RefreshCw, Server, Sun, Terminal,
} from 'lucide-react'
import { endpoint, type Check } from './health'
import { intervalSeconds, useHealth } from './useHealth'
import ServerStack from './ServerStack'

const clock = new Intl.DateTimeFormat(undefined, { timeStyle: 'medium' })

function CheckTime({ at }: { at: Date }) {
  return <time dateTime={at.toISOString()}>{clock.format(at)}</time>
}

function CheckHistory({ checks }: { checks: Check[] }) {
  return (
    <section className="panel overflow-hidden" aria-labelledby="history">
      <h2 id="history" className="flex items-center gap-2.5 px-6 py-5 text-lg font-semibold">
        <History size={20} className="muted" /> Recent checks
      </h2>
      <table className="w-full text-left text-sm" aria-labelledby="history">
        <thead>
          <tr><th>Time</th><th>Status</th><th>Response</th><th>Duration</th></tr>
        </thead>
        <tbody>
          {checks.map(({ result, detail, at, duration }) => (
            <tr key={at.getTime()}>
              <td><CheckTime at={at} /></td>
              <td>
                <span className="badge" data-state={result}>
                  <span className="dot" />{result}
                </span>
              </td>
              <td>{detail}</td>
              <td>{duration} ms</td>
            </tr>
          ))}
          {!checks.length && (
            <tr><td colSpan={4} className="muted">Waiting for the first check…</td></tr>
          )}
        </tbody>
      </table>
    </section>
  )
}

function describe(check?: Check) {
  if (!check) return 'Waiting for a response from the local API.'
  if (check.result === 'Online') return 'The local API is responding normally.'
  if (check.detail === 'Timed out') return 'The local API didn’t respond within 5 seconds.'
  if (check.detail === 'Invalid response') return 'The local API returned an unexpected response.'
  return 'Check that the local API is running, then refresh.'
}

export default function App() {
  const [automatic, setAutomatic] = useState(true)
  const [light, setLight] = useState(false)
  const { data: checks = [], isFetching, refetch } = useHealth(automatic)
  const current = isFetching ? undefined : checks[0]
  const state = current?.result ?? 'Checking'

  return (
    <div className={light ? 'app light' : 'app'}>
      <header>
        <div className="wrap flex h-[72px] items-center justify-between">
          <div className="flex items-center gap-2 text-[22px] font-bold tracking-tight">
            <img width="33" height="33" alt="" src="/mark.svg" /> RepoPilot
          </div>
          <div className="muted flex items-center gap-5">
            <span className="hidden items-center gap-2 text-sm sm:flex">
              <Monitor size={17} /> Local workspace
            </span>
            <button className="theme" aria-label={light ? 'Use dark theme' : 'Use light theme'}
              onClick={() => setLight(!light)}>
              {light ? <Moon size={19} /> : <Sun size={19} />}
            </button>
          </div>
        </div>
      </header>

      <main className="wrap grid gap-6 py-10 sm:py-14">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-[32px] font-semibold tracking-tight">System status</h1>
          <div className="flex items-center gap-5 max-sm:w-full max-sm:justify-between">
            <button role="switch" aria-checked={automatic} className="auto"
              onClick={() => setAutomatic(!automatic)}>
              <span className="track" /> <span>Auto-check <span className="max-[370px]:hidden">every </span>{intervalSeconds}s</span>
            </button>
            <button className="refresh" onClick={() => void refetch()} disabled={isFetching}>
              <RefreshCw size={16} className={isFetching ? 'motion-safe:animate-spin' : ''} />
              Refresh
            </button>
          </div>
        </div>

        <section className="panel overflow-hidden" aria-labelledby="service" data-state={state}>
          <div className="hero relative isolate flex items-center">
            <div className="status-copy">
              <h2 id="service" className="flex items-center gap-2.5 font-medium">
                <Server size={18} className="muted" /> API server
              </h2>
              <div role="status" aria-atomic="true">
                <div className="result"><span className="dot" />{state}</div>
                <p className="muted text-[15px]">{describe(current)}</p>
              </div>
            </div>
            <ServerStack />
          </div>
          <dl className="metrics grid sm:grid-cols-3">
            <div>
              <dt><Terminal />Endpoint</dt>
              <dd><span className="method">GET</span> {endpoint}</dd>
            </div>
            <div>
              <dt><Activity />Response time</dt>
              <dd>{current ? `${current.duration} ms` : '—'}</dd>
            </div>
            <div>
              <dt><Clock3 />Last checked</dt>
              <dd>{checks[0] ? <CheckTime at={checks[0].at} /> : '—'}</dd>
            </div>
          </dl>
        </section>
        <CheckHistory checks={checks} />
      </main>
    </div>
  )
}
