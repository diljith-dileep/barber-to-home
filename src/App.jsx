import { Navigate, Route, Routes } from 'react-router-dom'
import AdminLayout from './components/admin/AdminLayout.jsx'
import Layout from './components/layout/Layout.jsx'
import AdminProtectedRoute from './components/routing/AdminProtectedRoute.jsx'
import BookingProvider from './context/BookingProvider.jsx'
import BarberDetail from './pages/BarberDetail.jsx'
import BarberSelection from './pages/BarberSelection.jsx'
import Barbers from './pages/Barbers.jsx'
import BookingConfirmation from './pages/BookingConfirmation.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import Services from './pages/Services.jsx'
import AdminDashboard from './pages/admin/AdminDashboard.jsx'
import AdminLogin from './pages/admin/AdminLogin.jsx'

function CustomerLayout() {
  return (
    <BookingProvider>
      <Layout />
    </BookingProvider>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="admin/login" element={<AdminLogin />} />

      <Route element={<AdminProtectedRoute />}>
        <Route path="admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="*" element={<Navigate to="dashboard" replace />} />
        </Route>
      </Route>

      <Route element={<CustomerLayout />}>
        <Route index element={<Navigate to="home" replace />} />
        <Route path="home" element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="barbers" element={<Barbers />} />
        <Route path="barber/:id" element={<BarberDetail />} />
        <Route path="booking" element={<Navigate to="/booking/barber" replace />} />
        <Route path="booking/barber" element={<BarberSelection />} />
        <Route path="booking-confirmation" element={<BookingConfirmation />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
