import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';

const AddTruck = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    vid: '',
    transporter: '',
    vehicle_type: '',
    driver_image: null as File | null,
    dashcam_id: '',
    truck_image: null as File | null,
  });
  const [truckImagePreview, setTruckImagePreview] = useState<string | null>(null);
  const [driverImagePreview, setDriverImagePreview] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', {
      ...formData,
      driver_image: formData.driver_image?.name,
      truck_image: formData.truck_image?.name,
    });
    alert('Truck added successfully! Check console for form data.');
    // Reset form
    setFormData({
      vid: '',
      transporter: '',
      vehicle_type: '',
      driver_image: null,
      dashcam_id: '',
      truck_image: null,
    });
    setTruckImagePreview(null);
    setDriverImagePreview(null);
  };

  const handleFileChange = (field: 'driver_image' | 'truck_image', file: File | null) => {
    setFormData((prev) => ({ ...prev, [field]: file }));
    
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (field === 'truck_image') {
          setTruckImagePreview(reader.result as string);
        } else {
          setDriverImagePreview(reader.result as string);
        }
      };
      reader.readAsDataURL(file);
    } else {
      if (field === 'truck_image') {
        setTruckImagePreview(null);
      } else {
        setDriverImagePreview(null);
      }
    }
  };

  return (
    <div className="max-w-2xl">
      <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Add New Truck</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              VID <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.vid}
              onChange={(e) => setFormData({ ...formData, vid: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              placeholder="VID-10293"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Transporter <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.transporter}
              onChange={(e) => setFormData({ ...formData, transporter: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              placeholder="Habesha Transport"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Vehicle Type <span className="text-red-500">*</span>
            </label>
            <select
              required
              value={formData.vehicle_type}
              onChange={(e) => setFormData({ ...formData, vehicle_type: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            >
              <option value="">Select Vehicle Type</option>
              <option value="Trailer">Trailer</option>
              <option value="Tanker">Tanker</option>
              <option value="Flatbed">Flatbed</option>
              <option value="Container">Container</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Truck Image
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleFileChange('truck_image', e.target.files?.[0] || null)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
            {truckImagePreview && (
              <div className="mt-4">
                <p className="text-sm text-gray-600 mb-2">Preview:</p>
                <img
                  src={truckImagePreview}
                  alt="Truck preview"
                  className="w-full max-w-md h-48 object-cover rounded-lg border-2 border-blue-200 shadow-md"
                />
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Driver Image
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleFileChange('driver_image', e.target.files?.[0] || null)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
            {driverImagePreview && (
              <div className="mt-4">
                <p className="text-sm text-gray-600 mb-2">Preview:</p>
                <img
                  src={driverImagePreview}
                  alt="Driver preview"
                  className="w-32 h-32 object-cover rounded-lg border-2 border-blue-200 shadow-md"
                />
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Dashcam ID <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.dashcam_id}
              onChange={(e) => setFormData({ ...formData, dashcam_id: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              placeholder="DCM-9921"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Add Truck
            </button>
            <button
              type="button"
              onClick={() => navigate('/truck/view')}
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

export default AddTruck;
