import { useState } from 'react';
import { mockCarTypes } from '../../data/mockData';
import type { CarType } from '../../data/mockData';

const ViewCarType = () => {
  const [carTypes, setCarTypes] = useState<CarType[]>(mockCarTypes);

  const handleDelete = (carType: string) => {
    if (window.confirm(`Are you sure you want to delete car type "${carType}"?`)) {
      setCarTypes(carTypes.filter((ct) => ct.car_type !== carType));
    }
  };

  const handleEdit = (carType: CarType) => {
    console.log('Edit car type:', carType);
    const newType = prompt('Enter new car type name:', carType.car_type);
    if (newType && newType.trim()) {
      setCarTypes(
        carTypes.map((ct) => (ct.car_type === carType.car_type ? { car_type: newType.trim() } : ct))
      );
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold">Car Type</th>
                <th className="px-6 py-4 text-center text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {carTypes.map((carType, index) => (
                <tr key={index} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{carType.car_type}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => handleEdit(carType)}
                        className="px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(carType.car_type)}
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

export default ViewCarType;
