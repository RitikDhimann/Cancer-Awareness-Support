
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, LineElement, CategoryScale, LinearScale, PointElement } from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

export default function Dashboard() {
  // Dummy Data
  const donations = [
    { id: 1, name: "Rohan", amount: 500, date: "2025-01-02" },
    { id: 2, name: "Simran", amount: 1000, date: "2025-01-05" },
    { id: 3, name: "Aman", amount: 750, date: "2025-01-12" },
    { id: 4, name: "Priya", amount: 1200, date: "2025-01-22" }
  ];

  const totalDonations = donations.reduce((sum, d) => sum + d.amount, 0);
  const totalDonors = donations.length;

  const chartData = {
    labels: donations.map((d) => d.date),
    datasets: [
      {
        label: "Donation Amount",
        data: donations.map((d) => d.amount),
        borderColor: "#ef4444",
        backgroundColor: "rgba(239,68,68,0.3)",
        tension: 0.4,
      },
    ],
  };

  return (
    <section className="dashboard-section">
      <div className="container">
        <h2 className="dash-title">Donation Tracking Dashboard</h2>

        {/* Stats */}
        <div className="stats-cards">
          <div className="stat-card">
            <h3>₹ {totalDonations}</h3>
            <p>Total Donations</p>
          </div>

          <div className="stat-card">
            <h3>{totalDonors}</h3>
            <p>Number of Donors</p>
          </div>
        </div>

        {/* Chart */}
        <div className="card chart-card">
          <h3>Donation Trend Chart</h3>
          <Line data={chartData} />
        </div>

        {/* Table */}
        <div className="card table-card">
          <h3>Donation List</h3>
          <table className="donation-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Amount (₹)</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {donations.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>₹ {item.amount}</td>
                  <td>{item.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </section>
  );
}
