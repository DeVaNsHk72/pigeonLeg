import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Pad from './Pad';
import Landing from './Landing';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/:padId" element={<Pad />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
