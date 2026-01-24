// src/pages/dashboard/components/AlertList.jsx
const alerts = [
  { type: "warning", message: "Competitor A traffic dropped 18%" },
  { type: "info", message: "Competitor B trending on social media" },
  { type: "warning", message: "SEO score decline for Brand C" }
];

const AlertList = () => {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <h3 className="text-lg font-semibold mb-3">Alerts & Anomalies</h3>

      <ul className="space-y-2">
        {alerts.map((alert, index) => (
          <li
            key={index}
            className={`text-sm p-2 rounded ${
              alert.type === "warning"
                ? "bg-red-100 text-red-700"
                : "bg-blue-100 text-blue-700"
            }`}
          >
            {alert.message}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AlertList;
