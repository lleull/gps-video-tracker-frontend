const Dashboard = () => {
  const stats = [
    {
      title: 'Number of Trucks',
      value: '24',
      icon: '🚛',
      bgColor: 'bg-blue-500',
    },
    {
      title: 'Transporter Amount',
      value: '$125,430',
      icon: '💰',
      bgColor: 'bg-green-500',
    },
    {
      title: 'New Truck Weekly',
      value: '3',
      icon: '📈',
      bgColor: 'bg-purple-500',
    },
    {
      title: 'Active Truck Amount',
      value: '18',
      icon: '✅',
      bgColor: 'bg-emerald-500',
    },
    {
      title: 'Offline Truck Amount',
      value: '6',
      icon: '⚠️',
      bgColor: 'bg-red-500',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-100"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className={`${stat.bgColor} rounded-lg p-3 text-2xl`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
        <h2 className="text-xl font-bold text-gray-900 mb-4">System Overview</h2>
        <p className="text-gray-600">
          Welcome to the Oil Transport Monitoring System. Monitor your fleet, manage vehicles, and track
          transportation activities from this centralized dashboard.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
