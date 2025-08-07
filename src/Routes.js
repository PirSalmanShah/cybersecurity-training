import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import Modules from './components/Modules';
import Simulations from './components/Simulations';
import PhishingModule from './components/modules/PhishingModule';
import PasswordModule from './components/modules/PasswordModule';
import VulnerabilitiesModule from './components/modules/VulnerabilitiesModule';
import WebSecurityModule from './components/modules/WebSecurityModule';
import SocialEngineeringModule from './components/modules/SocialEngineeringModule';
import IncidentResponseModule from './components/modules/IncidentResponseModule';
import CSRFModule from './components/modules/CSRFModule';
import XSSModule from './components/modules/XSSModule';
import CloudSecurityModule from './components/modules/CloudSecurityModule';
import IoTSecurityModule from './components/modules/IoTSecurityModule';
import PhishingSim from './components/simulations/PhishingSim';
import XSSDemo from './components/simulations/XSSDemo';
import CSRFDemo from './components/simulations/CSRFDemo';
import SQLIDemo from './components/simulations/SQLIDemo';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/modules" element={<Modules />} />
      <Route path="/simulations" element={<Simulations />} />
      <Route path="/module/phishing" element={<PhishingModule />} />
      <Route path="/module/passwords" element={<PasswordModule />} />
      <Route path="/module/vulnerabilities" element={<VulnerabilitiesModule />} />
      <Route path="/module/web-security" element={<WebSecurityModule />} />
      <Route path="/module/social-engineering" element={<SocialEngineeringModule />} />
      <Route path="/module/incident-response" element={<IncidentResponseModule />} />
      <Route path="/module/csrf" element={<CSRFModule />} />
      <Route path="/module/xss" element={<XSSModule />} />
      <Route path="/module/cloud-security" element={<CloudSecurityModule />} />
      <Route path="/module/iot-security" element={<IoTSecurityModule />} />
      <Route path="/simulation/phishing" element={<PhishingSim />} />
      <Route path="/simulation/xss" element={<XSSDemo />} />
      <Route path="/simulation/csrf" element={<CSRFDemo />} />
      <Route path="/simulation/sqli" element={<SQLIDemo />} />
    </Routes>
  );
};

export default AppRoutes; 