// Data to mimic API response
const MOCK_USERS = [
  { id: 101, name: 'Alice Smith', email: 'alice@corp.com', country: 'USA', status: 'Active', joined: '2024-01-15' },
  { id: 102, name: 'Bob Johnson', email: 'bob@corp.com', country: 'Canada', status: 'Active', joined: '2023-11-20' },
  { id: 103, name: 'Cathy Lee', email: 'cathy@corp.com', country: 'UK', status: 'Suspended', joined: '2024-02-01' },
  { id: 104, name: 'David Chen', email: 'david@corp.com', country: 'India', status: 'Active', joined: '2023-10-10' },
  { id: 105, name: 'Eva Brown', email: 'eva@corp.com', country: 'USA', status: 'Pending', joined: '2024-03-05' },
];

const SUMMARY_CARDS = [
  { title: 'Total Users', value: '25,400', icon: 'fas fa-users', color: 'blue' },
  { title: 'New This Month', value: '1,200', icon: 'fas fa-user-plus', color: 'green' },
  { title: 'Active Countries', value: '75', icon: 'fas fa-globe-americas', color: 'purple' },
];

// Helper to render the status badge in the table
const StatusBadge = ({ status }) => {
  let color = 'gray';
  if (status === 'Active') color = 'green';
  else if (status === 'Suspended') color = 'red';
  else if (status === 'Pending') color = 'yellow';

  return (
    <span
      className={`px-2 py-1 text-xs font-semibold rounded-full bg-${color}-100 text-${color}-800`}
    >
      {status}
    </span>
  );
};

// Helper component for the summary cards
const SummaryCard = ({ title, value, icon, color }) => (
  <div
    className={`bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:scale-[1.01] cursor-pointer flex-1 min-w-[280px]`}
  >
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>
      </div>
      <div
        className={`p-3 rounded-full bg-${color}-500 text-white shadow-md`}
      >
        {/* Assumes Font Awesome is linked in _app.js */}
        <i className={`${icon} text-xl`}></i>
      </div>
    </div>
    <div className="mt-4">
      <p className={`text-xs bg-${color}-100 text-${color}-600 inline-block px-2 py-0.5 rounded-full`}>
        3.5% increase
      </p>
    </div>
  </div>
);