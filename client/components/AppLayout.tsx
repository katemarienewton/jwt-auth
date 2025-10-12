import { Outlet } from 'react-router'

import Nav from './Nav.tsx'

export default function AppLayout() {
  return (
    <>
      <Nav />
      <main>
        <Outlet />
      </main>
    </>
  )
}
