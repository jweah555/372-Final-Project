import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import SignUp from './Pages/SignUp'
import Home from './Pages/Home'
import Login from './Pages/Login'
import { useAuth } from './useAuth';
import Header from './Components/Header';
import Cards from './Pages/Cards'
import Update from './Pages/Update'
// import './App.css';

function RequireAuth({ children }) {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return <p>Checking your session...</p>;
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;
  return children;
}


function AppLayout() {
  const { user, isLoading, error, logout } = useAuth();
  const [logoutError, setLogoutError] = useState('');

  const handleLogout = async () => {
    setLogoutError('');
    try {
      await logout();
    } catch (requestError) {
      setLogoutError(requestError.message);
    }
  };

  return (
    <>
   
      <Routes>
        <Route path="/" element={<RequireAuth><Home/></RequireAuth>} />
    

        <Route path="/cards" element={<RequireAuth><Cards mode="cards"/></RequireAuth>} />

        <Route path="/update" element={<RequireAuth><Update mode="update"/></RequireAuth>} />
   
        <Route path="/login" element={<Login mode="login" />} />
        <Route path="/signup" element={<SignUp mode="signup" />} />
        


  
      </Routes>
    </>
  );
}



function App() {
  return (
 
     
        <Router>
          <AppLayout/>
        </Router>
 
  )
}

export default App
