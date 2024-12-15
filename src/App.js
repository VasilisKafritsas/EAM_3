import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Register from './component/Register';
import Login from './component/Login';
import Profile from './component/Profile';
import LandingPage from './component/LandingPage';

function App() {
  
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="profile" element={<Profile/>} />
          <Route path="/" element={<LandingPage />} />
          <Route path="register" element={<Register/>} />
          <Route path="Login" element={<Login/>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
