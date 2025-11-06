import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/analytics" element={<div className='text-white p-10'>Analytics Page</div>} />
      <Route path="/contacts" element={<div className='text-white p-10'>Contacts Page</div>} />
      <Route path="/mail" element={<div className='text-white p-10'>Mail Page</div>} />
      <Route path="/calendar" element={<div className='text-white p-10'>Calendar Page</div>} />
      <Route path="/settings" element={<div className='text-white p-10'>Settings Page</div>} />
    </Routes>
  );
}
