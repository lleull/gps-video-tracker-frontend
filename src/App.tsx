import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './components/MainLayout';
import Dashboard from './pages/Dashboard';
import ViewTruck from './pages/truck/ViewTruck';
import AddTruck from './pages/truck/AddTruck';
import ViewCarType from './pages/carType/ViewCarType';
import AddCarType from './pages/carType/AddCarType';
import ViewClients from './pages/clients/ViewClients';
import AddClient from './pages/clients/AddClient';
import Camera from './pages/Camera';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="truck/view" element={<ViewTruck />} />
          <Route path="truck/add" element={<AddTruck />} />
          <Route path="car-type/view" element={<ViewCarType />} />
          <Route path="car-type/add" element={<AddCarType />} />
          <Route path="clients/view" element={<ViewClients />} />
          <Route path="clients/add" element={<AddClient />} />
          <Route path="camera" element={<Camera />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
