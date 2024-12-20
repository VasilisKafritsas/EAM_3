import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Register from './component/Register/Register';
import Login from './component/Login/Login';
import Profile from './component/Profile/Profile';
import LandingPage from './component/LandingPage/LandingPage';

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
