import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { StudentProvider } from './context/StudentContext';

const container = document.getElementById('root');
const root = createRoot(container); // FIXED: Define root correctly

root.render(
   <StudentProvider>
     <App />
   </StudentProvider>
);