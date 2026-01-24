const Comparison = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="border-b text-gray-500">
          <tr>
            <th className="py-2 text-left">Metric</th>
            <th>Your Site</th>
            <th>Competitor</th>
          </tr>
        </thead>
        <tbody className="divide-y dark:divide-gray-700">
          <tr>
            <td className="py-2">Monthly Visits</td>
            <td>1.2M</td>
            <td>2.8M</td>
          </tr>
          <tr>
            <td className="py-2">Backlinks</td>
            <td>12K</td>
            <td>41K</td>
          </tr>
          <tr>
            <td className="py-2">SEO Score</td>
            <td>76%</td>
            <td>84%</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default Comparison;
