import { BrowserRouter as Router, Route, Routes, Navigate, Link } from "react-router-dom";
import SortingPage from "./Pages/SortingPage";
import GraphPage from "./Pages/GraphPage";
import QuizPage from "./Pages/QuizPage";
import NotesPage from "./Pages/NotesPage";
import LoginPage from "./Pages/LoginPage";
import RegisterPage from "./Pages/RegisterPage";
import './App.css';

function PrivateRoute({ children }) {
  const loggedIn = localStorage.getItem("loggedIn") === "true";
  return loggedIn ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <Router>
      <nav>
        <Link to="/">Sorting</Link> | 
        <Link to="/graphs">Graphs</Link> | 
        <Link to="/quiz">Quiz</Link> | 
        <Link to="/notes">Notes</Link> | 
        <Link to="/login">Logout</Link>
      </nav>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected Routes */}
        <Route path="/" element={<PrivateRoute><SortingPage /></PrivateRoute>} />
        <Route path="/graphs" element={<PrivateRoute><GraphPage /></PrivateRoute>} />
        <Route path="/quiz" element={<PrivateRoute><QuizPage /></PrivateRoute>} />
        <Route path="/notes" element={<PrivateRoute><NotesPage /></PrivateRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
