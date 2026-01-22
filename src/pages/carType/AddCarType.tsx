import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';

const AddCarType = () => {
  const navigate = useNavigate();
  const [carType, setCarType] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log('Car type submitted:', carType);
    alert(`Car type "${carType}" added successfully! Check console for data.`);
    setCarType('');
  };

  return (
    <div className="max-w-2xl">
      <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Add New Car Type</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Car Type <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={carType}
              onChange={(e) => setCarType(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              placeholder="e.g., Trailer, Tanker, Flatbed"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Add Car Type
            </button>
            <button
              type="button"
              onClick={() => navigate('/car-type/view')}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCarType;
