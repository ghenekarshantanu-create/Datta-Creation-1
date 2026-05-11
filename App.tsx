/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import PlanDetails from './pages/PlanDetails';
import Footer from './components/Footer';
import CursorGlow from './components/CursorGlow';

export default function App() {
  return (
    <Router>
      <div className="relative min-h-screen">
        <CursorGlow />
        <Navbar />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/plan/:planId" element={<PlanDetails />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}
