// src/pages/dashboard/Metrics.jsx
import TrafficComparisonChart from "./components/TrafficComparisonChart";
import SocialEngagementChart from "./components/SocialEngagementChart";
import SeoScoreChart from "./components/SeoScoreChart";
import MarketShareChart from "./components/MarketShareChart";

const Metrics = () => {
  return (
    <div className="space-y-6">

      <TrafficComparisonChart />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SocialEngagementChart />
        <SeoScoreChart />
      </div>

      <MarketShareChart />

    </div>
  );
};

export default Metrics;
