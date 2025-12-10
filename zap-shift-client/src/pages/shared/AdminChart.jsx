import { Pie, PieChart, Tooltip, Legend } from "recharts";
const AdminChart = ({ deliveryStatus }) => {
    const chartData = deliveryStatus.map((item) => {
      return { name: item.status, value: item.count };
    });

  return (
    <div className="w-full h-[400px]">
      <PieChart
        style={{
          width: "100%",
          maxWidth: "500px",
          maxHeight: "80vh",
          aspectRatio: 2,
        }}
        responsive
      >
        <Pie
          dataKey="value"
          startAngle={180}
          endAngle={0}
          data={chartData}
          cx="50%"
          cy="100%"
          outerRadius="120%"
          fill="#8884d8"
          label
          isAnimationActive={true}
        />
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
};

export default AdminChart;
