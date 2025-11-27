import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { PunyaKosh } from './pages/PunyaKosh';
import { Salaries } from './pages/Salaries';
import { Donate } from './pages/Donate';
import { DonateSuccess } from './pages/DonateSuccess';
import { Track } from './pages/Track';
import { Causes } from './pages/Causes';
import { CauseDetail } from './pages/CauseDetail';
import { Guthi } from './pages/Guthi';
import { Profile } from './pages/Profile';
import { Admin } from './pages/Admin';
import { NotFound } from './pages/NotFound';
import { ScrollToTop } from './components/ScrollToTop';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/punya" element={<PunyaKosh />} />
          <Route path="/salaries" element={<Salaries />} />
          <Route path="/causes" element={<Causes />} />
          <Route path="/causes/:id" element={<CauseDetail />} />
          <Route path="/guthi" element={<Guthi />} />
          <Route path="/donate/:id" element={<Donate />} />
          <Route path="/donate/success" element={<DonateSuccess />} />
          <Route path="/track/:id" element={<Track />} />
          <Route path="/track" element={<Track />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/admin" element={<Admin />} />
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;