// The one route: the boards. A page that throws shows its error inside the shell, so the "Update ready · Restart" prompt
// stays above it: an old build kept on the device that can't read a newer API can still restart into the new one.
import { createBrowserRouter, Link, useRouteError, type RouteObject } from 'react-router'
import Ranker from '../ranker'
import { Root } from './Root'

function PageError() {
  const error = useRouteError()
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center gap-3 bg-page p-8 text-center text-ink-soft">
      <p>This page hit an error{error instanceof Error ? `: ${error.message}` : ''}.</p>
      <p className="text-sm">If “Update ready” shows above, Restart loads the newest build.</p>
      <div className="flex gap-2">
        <button type="button" onClick={() => window.location.reload()} className="min-h-11 rounded-sm bg-raised px-4 font-semibold text-ink">Reload</button>
        <Link to="/" className="flex min-h-11 items-center rounded-sm bg-raised px-4 font-semibold text-ink">Uma Ranker</Link>
      </div>
    </div>
  )
}

export const routes: RouteObject[] = [
  { element: <Root />, children: [{ path: '*', element: <Ranker />, errorElement: <PageError /> }] },
]

export const router = createBrowserRouter(routes)
