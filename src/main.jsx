import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrokerManagement } from './broker-management';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrokerManagement />
  </React.StrictMode>
);
