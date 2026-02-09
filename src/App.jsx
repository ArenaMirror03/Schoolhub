import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Signup from "./Components/Pages/signup.jsx";
import Signin from "./Components/Pages/signin.jsx";
import Dashboard from "./Components/Pages/dashboard.jsx";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
