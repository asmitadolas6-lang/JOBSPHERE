import React from 'react';
import statisticsData from '../../data/statistics.json';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
} from 'chart.js';
import { Bar, Pie, Line } from 'react-chartjs-2';
import { BarChart3, TrendingUp, DollarSign, Award, Users } from 'lucide-react';
import StatCard from '../../components/dashboard/StatCard';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
);

const Analytics = () => {
  const { summary, branchWisePlacement, salaryDistribution, topRecruiters, monthlyApplicationsTrend } = statisticsData;

  // 1. Branch-Wise Placement Rate (Bar Chart)
  const branchChartData = {
    labels: branchWisePlacement.map((b) => b.branch.replace(/\s*\(.*?\)\s*/g, '')),
    datasets: [
      {
        label: 'Placement Percentage (%)',
        data: branchWisePlacement.map((b) => b.rate),
        backgroundColor: '#1E4ED8',
        borderRadius: 6
      },
      {
        label: 'Average Package (LPA)',
        data: branchWisePlacement.map((b) => b.avgPackage),
        backgroundColor: '#10B981',
        borderRadius: 6
      }
    ]
  };

  // 2. Salary Bracket Distribution (Pie / Doughnut Chart)
  const salaryChartData = {
    labels: salaryDistribution.map((s) => s.bracket),
    datasets: [
      {
        label: 'Candidates Placed',
        data: salaryDistribution.map((s) => s.count),
        backgroundColor: [
          '#60A5FA', // 3.5 - 6 LPA
          '#1E4ED8', // 6 - 10 LPA
          '#0A1F44', // 10 - 18 LPA
          '#E63946'  // 18 - 30 LPA
        ],
        borderWidth: 2,
        borderColor: '#FFFFFF'
      }
    ]
  };

  // 3. Monthly Recruitment Drive Activity (Line Chart)
  const trendChartData = {
    labels: monthlyApplicationsTrend.map((m) => m.month),
    datasets: [
      {
        label: 'Applications Submitted',
        data: monthlyApplicationsTrend.map((m) => m.applications),
        borderColor: '#1E4ED8',
        backgroundColor: 'rgba(30, 78, 216, 0.1)',
        tension: 0.3,
        fill: true
      },
      {
        label: 'Interviews Conducted',
        data: monthlyApplicationsTrend.map((m) => m.interviews),
        borderColor: '#F59E0B',
        backgroundColor: 'transparent',
        tension: 0.3
      },
      {
        label: 'Offers Accepted',
        data: monthlyApplicationsTrend.map((m) => m.offers),
        borderColor: '#10B981',
        backgroundColor: 'transparent',
        tension: 0.3
      }
    ]
  };

  // 4. Top Recruiters Hiring Volume
  const recruitersChartData = {
    labels: topRecruiters.map((r) => r.company.split(' ')[0]),
    datasets: [
      {
        label: 'Students Hired',
        data: topRecruiters.map((r) => r.hired),
        backgroundColor: '#0A1F44',
        borderRadius: 6
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          font: { family: "'Inter', sans-serif", size: 12, weight: 600 },
          color: '#374151'
        }
      }
    }
  };

  return (
    <div className="analytics-page">
      <div className="dashboard-page-header">
        <div className="dashboard-page-title">
          <h1>Campus Placement Analytics & Insights</h1>
          <p>Key recruitment indicators, salary brackets, department placement rates, and recruiter volume</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="stat-cards-grid">
        <StatCard
          icon={Award}
          label="Overall Placement Rate"
          value={`${summary.placementRate}%`}
          trend="+4.2%"
          theme="green"
          subtext="across graduating batch"
        />
        <StatCard
          icon={DollarSign}
          label="Average Package (LPA)"
          value={`₹${summary.averagePackageLPA} L`}
          trend="+14% YoY"
          theme="blue"
          subtext="mean package"
        />
        <StatCard
          icon={TrendingUp}
          label="Highest Offer"
          value={`₹${summary.highestPackageLPA} L`}
          trend="Google India"
          theme="red"
          subtext="dream tier offer"
        />
        <StatCard
          icon={Users}
          label="Total Offers Released"
          value={summary.studentsPlaced}
          trend="+28 vs 2025"
          theme="navy"
          subtext="successful placements"
        />
      </div>

      {/* Analytics Charts Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(460px, 1fr))', gap: '2rem', marginBottom: '2.5rem' }}>
        {/* Chart 1: Branch-wise Placement & Avg LPA */}
        <div className="card" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.15rem', color: 'var(--primary-navy)', marginBottom: '1.25rem' }}>
            Department Placement Rate (%) & Average Package
          </h3>
          <div style={{ height: '300px', position: 'relative' }}>
            <Bar data={branchChartData} options={chartOptions} />
          </div>
        </div>

        {/* Chart 2: Salary Bracket Distribution */}
        <div className="card" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.15rem', color: 'var(--primary-navy)', marginBottom: '1.25rem' }}>
            Placement Distribution by Salary Bracket (LPA)
          </h3>
          <div style={{ height: '300px', position: 'relative' }}>
            <Pie data={salaryChartData} options={chartOptions} />
          </div>
        </div>

        {/* Chart 3: Monthly Applications & Conversion Funnel */}
        <div className="card" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.15rem', color: 'var(--primary-navy)', marginBottom: '1.25rem' }}>
            Monthly Campus Recruitment Activity Trend
          </h3>
          <div style={{ height: '300px', position: 'relative' }}>
            <Line data={trendChartData} options={chartOptions} />
          </div>
        </div>

        {/* Chart 4: Top Recruiting Employers */}
        <div className="card" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.15rem', color: 'var(--primary-navy)', marginBottom: '1.25rem' }}>
            Top Corporate Recruiters by Headcount Hired
          </h3>
          <div style={{ height: '300px', position: 'relative' }}>
            <Bar data={recruitersChartData} options={chartOptions} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
