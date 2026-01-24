const AnalysisOverview = () => {
  return (
    <div className="grid md:grid-cols-4 gap-4">

      {[
        { label: "Traffic Score", value: "78%" },
        { label: "SEO Health", value: "82%" },
        { label: "Page Speed", value: "2.3s" },
        { label: "Backlinks", value: "41K" },
      ].map((item, i) => (
        <div
          key={i}
          className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow"
        >
          <p className="text-sm text-gray-500">{item.label}</p>
          <p className="text-xl font-semibold text-gray-900 dark:text-white">
            {item.value}
          </p>
        </div>
      ))}

    </div>
  );
};

export default AnalysisOverview;
