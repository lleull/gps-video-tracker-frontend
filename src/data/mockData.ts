export interface Truck {
  vid: string;
  transporter: string;
  vehicle_type: string;
  driver_image: string;
  dashcam_id: string;
  truck_image?: string;
}

export interface CarType {
  car_type: string;
}

export interface Client {
  owner_name: string;
  username: string;
  password: string;
}

export const mockTrucks: Truck[] = [
  {
    vid: 'VID-10293',
    transporter: 'Habesha Transport',
    vehicle_type: 'Trailer',
    driver_image: 'uploads/drivers/driver1.jpg',
    dashcam_id: 'DCM-9921',
    truck_image: 'https://images.unsplash.com/photo-1601581875036-1c5c5e0b5b1c?w=400&h=300&fit=crop',
  },
  {
    vid: 'VID-10294',
    transporter: 'Ethio Logistics',
    vehicle_type: 'Tanker',
    driver_image: 'uploads/drivers/driver2.jpg',
    dashcam_id: 'DCM-9922',
    truck_image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop',
  },
  {
    vid: 'VID-10295',
    transporter: 'Blue Nile Transport',
    vehicle_type: 'Trailer',
    driver_image: 'uploads/drivers/driver3.jpg',
    dashcam_id: 'DCM-9923',
    truck_image: 'https://images.unsplash.com/photo-1601581875036-1c5c5e0b5b1c?w=400&h=300&fit=crop',
  },
];

export const mockCarTypes: CarType[] = [
  { car_type: 'Trailer' },
  { car_type: 'Tanker' },
  { car_type: 'Flatbed' },
  { car_type: 'Container' },
];

export const mockClients: Client[] = [
  {
    owner_name: 'Leul Mekonnen',
    username: 'leul_admin',
    password: 'StrongPassword123',
  },
  {
    owner_name: 'Alemayehu Tadesse',
    username: 'alemu_admin',
    password: 'SecurePass456',
  },
  {
    owner_name: 'Meron Bekele',
    username: 'meron_admin',
    password: 'SafePassword789',
  },
];
