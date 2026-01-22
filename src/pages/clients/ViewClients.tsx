import { useState } from 'react';
import { mockClients } from '../../data/mockData';
import type { Client } from '../../data/mockData';

const ViewClients = () => {
  const [clients, setClients] = useState<Client[]>(mockClients);
  const [showPasswords, setShowPasswords] = useState<{ [key: string]: boolean }>({});

  const handleDelete = (username: string) => {
    if (window.confirm(`Are you sure you want to delete client "${username}"?`)) {
      setClients(clients.filter((client) => client.username !== username));
    }
  };

  const handleEdit = (client: Client) => {
    console.log('Edit client:', client);
    alert(`Edit functionality for ${client.username} - Check console for data`);
  };

  const togglePasswordVisibility = (username: string) => {
    setShowPasswords((prev) => ({ ...prev, [username]: !prev[username] }));
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold">Owner Name</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Username</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Password</th>
                <th className="px-6 py-4 text-center text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {clients.map((client, index) => (
                <tr key={index} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{client.owner_name}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{client.username}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-700 font-mono">
                        {showPasswords[client.username] ? client.password : '••••••••'}
                      </span>
                      <button
                        onClick={() => togglePasswordVisibility(client.username)}
                        className="text-blue-600 hover:text-blue-700 text-sm"
                      >
                        {showPasswords[client.username] ? '👁️' : '👁️‍🗨️'}
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => handleEdit(client)}
                        className="px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(client.username)}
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

export default ViewClients;
