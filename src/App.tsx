import { Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/AppLayout'
import { DetailPage } from './pages/DetailPage'
import { GenresPage } from './pages/GenresPage'
import { LibraryPage } from './pages/LibraryPage'
import { ROUTES } from './routes'

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path={ROUTES.library} element={<LibraryPage />} />
        <Route path={ROUTES.animeDetail} element={<DetailPage />} />
        <Route path={ROUTES.genres} element={<GenresPage />} />
      </Route>
    </Routes>
  )
}

export default App
