// src/pages/dashboard/components/StatCard.jsx
const StatCard = ({ title, value }) => {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <p className="text-sm text-gray-500">{title}</p>
      <h2 className="text-2xl font-semibold mt-1">{value}</h2>
    </div>
  );
};

export default StatCard;
