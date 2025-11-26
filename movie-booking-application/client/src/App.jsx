import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import MovieDetailsPage from './pages/MovieDetailsPage';
import ShowBookingPage from './pages/ShowBookingPage';
import MyBookingsPage from './pages/MyBookingsPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminMoviesPage from './pages/AdminMoviesPage';
import AdminTheatresPage from './pages/AdminTheatresPage';
import AdminShowsPage from './pages/AdminShowsPage';
import AdminBookingsPage from './pages/AdminBookingsPage';
import AdminLayout from './pages/AdminLayout';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/movie/:id" element={<MovieDetailsPage />} />
              <Route path="/show/:id" element={<ShowBookingPage />} />
              <Route path="/my-bookings" element={<ProtectedRoute><MyBookingsPage /></ProtectedRoute>} />
              <Route path="/admin" element={<AdminRoute><AdminLayout><AdminDashboardPage /></AdminLayout></AdminRoute>} />
              <Route path="/admin/movies" element={<AdminRoute><AdminLayout><AdminMoviesPage /></AdminLayout></AdminRoute>} />
              <Route path="/admin/theatres" element={<AdminRoute><AdminLayout><AdminTheatresPage /></AdminLayout></AdminRoute>} />
              <Route path="/admin/shows" element={<AdminRoute><AdminLayout><AdminShowsPage /></AdminLayout></AdminRoute>} />
              <Route path="/admin/bookings" element={<AdminRoute><AdminLayout><AdminBookingsPage /></AdminLayout></AdminRoute>} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
