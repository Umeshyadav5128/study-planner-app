import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Planner from './pages/Planner';
import Subjects from './pages/Subjects';
import Timer from './pages/Timer';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="planner" element={<Planner />} />
          <Route path="subjects" element={<Subjects />} />
          <Route path="timer" element={<Timer />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
