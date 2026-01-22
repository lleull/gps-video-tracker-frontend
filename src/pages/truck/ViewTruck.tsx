import { useState } from 'react';
import { mockTrucks } from '../../data/mockData';
import type { Truck } from '../../data/mockData';

const ViewTruck = () => {
  const [trucks, setTrucks] = useState<Truck[]>(mockTrucks);

  const handleDelete = (vid: string) => {
    if (window.confirm(`Are you sure you want to delete truck ${vid}?`)) {
      setTrucks(trucks.filter((truck) => truck.vid !== vid));
    }
  };

  const handleEdit = (truck: Truck) => {
    console.log('Edit truck:', truck);
    // In a real app, this would navigate to an edit page or open a modal
    alert(`Edit functionality for ${truck.vid} - Check console for data`);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold">VID</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Transporter</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Vehicle Type</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Truck Image</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Driver Image</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Dashcam ID</th>
                <th className="px-6 py-4 text-center text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {trucks.map((truck) => (
                <tr key={truck.vid} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{truck.vid}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{truck.transporter}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{truck.vehicle_type}</td>
                  <td className="px-6 py-4">
                    {truck.truck_image ? (
                      <img
                        src={truck.truck_image}
                        alt={`Truck ${truck.vid}`}
                        className="w-24 h-20 object-cover rounded-lg border-2 border-blue-200 shadow-md hover:shadow-lg transition-shadow"
                      />
                    ) : (
                      <div className="w-24 h-20 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg flex items-center justify-center text-gray-500 text-xs border-2 border-gray-300">
                        🚛 No Image
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center text-blue-600 text-xs border-2 border-blue-300 font-medium">
                      👤 Driver
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">{truck.dashcam_id}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => handleEdit(truck)}
                        className="px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(truck.vid)}
                        className="px-3 py-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ViewTruck;
