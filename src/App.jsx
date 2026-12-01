import BookingForms from './components/forms/BookingForms'
import HotelsPage from './pages/HotelsPage'
import { BrowserRouter as Router, Route, Routes } from 'react-router'
import LoginPage from './pages/LoginPage'
import AdminPage from './pages/AdminPage'
import AccountPage from './pages/AccountPage'
import Header from './components/Header'

function App() {
  return (
    <Router basename="/hotel-booking-frontend">
      <Routes>
        <Route path="/" element={<>
          <div id="App">
            <Header />
            <HotelsPage />
          </div>
        </>
        } />
        <Route path="/booking" element={
          <>
            <div id="App">
              <Header />
              <BookingForms />
            </div>
          </>
        } />
        <Route path="/profile/login" element={
          <>
            <div id="App">
              <Header />
              <LoginPage />
            </div>
          </>
        } />
        <Route path="/profile/account" element={
          <>
            <div id="App">
              <Header />
              <AccountPage />
            </div>
          </>
        } />
        <Route path="/admin/dashboard" element={
          <>
            <div id="App">
              <Header />
              <AdminPage />
            </div>
          </>
        } />
        <Route path="*" element={
          <div id="App">
            <Header />
            <h1>404 Not found friend...</h1>
          </div>
        } />
      </Routes>
    </Router>
  )
}

export default App
