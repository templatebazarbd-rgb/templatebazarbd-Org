
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Checkout } from './pages/Checkout';
import { AdminDashboard } from './pages/AdminDashboard';

// Placeholder Pages
const TemplatesPage = () => (
  <div className="container mx-auto px-4 py-24 text-center">
    <h1 className="text-4xl font-bold mb-4">Templates Marketplace</h1>
    <p className="text-gray-500">Coming Soon: Full listing with advanced filters.</p>
  </div>
);

const App: React.FC = () => {
  return (
    <AppProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/templates" element={<TemplatesPage />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Layout>
      </Router>
    </AppProvider>
  );
};

export default App;
