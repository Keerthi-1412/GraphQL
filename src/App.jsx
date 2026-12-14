import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ApolloProvider } from '@apollo/client';
import ProtectedRoute from './contexts/ProtectedRoute';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import client from './contexts/ApolloClient';
import LoginPage from './pages/LoginForm';
import ProfilePage from './pages/ProfilePage';
import Header from './elements/layout/Header';
import WelcomeMessage from './elements/layout/WelcomeMessage';

function App() {
  return (
    <AuthProvider>
      <ApolloProvider client={client}>
        <ThemeProvider>
          <Router basename="/graphQL">
            <Routes>
              <Route
                path="/login"
                element={
                  <>
                    <Header />
                    <WelcomeMessage />
                    <LoginPage />
                  </>
                }
              />

              {/* Only reachable with a valid token */}
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <>
                      <Header />
                      <ProfilePage />
                    </>
                  </ProtectedRoute>
                }
              />
              <Route path="/" element={<Navigate to="/profile" replace />} />
            </Routes>
          </Router>
        </ThemeProvider>
      </ApolloProvider>
    </AuthProvider>
  );
}

export default App;
