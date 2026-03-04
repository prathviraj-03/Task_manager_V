import { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { statsAPI } from '../../../api/stats';
import { getErrorMsg } from '../../../utils/helpers';
import { useAuth } from '../../auth/hooks/useAuth';
import Navbar from '../../../components/layout/Navbar';
import Loader from '../../../components/common/Loader';
import StatsCard from '../components/StatsCard';
import toast from 'react-hot-toast';
import {
  HiOutlineClipboardList,
  HiOutlineClipboardCheck,
  HiOutlineClock,
  HiOutlineCheckCircle,
  HiOutlineUsers,
} from 'react-icons/hi';

/* Chart.js */
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  RadialLinearScale,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Doughnut, Bar, Pie, PolarArea } from 'react-chartjs-2';

ChartJS.register(
  ArcElement, BarElement, CategoryScale, LinearScale,
  PointElement, LineElement, RadialLinearScale,
  Tooltip, Legend, Filler,
);

/* ── chart option presets ── */
const doughnutOpts = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: '68%',
  plugins: {
    legend: { position: 'bottom', labels: { padding: 16, usePointStyle: true, pointStyleWidth: 10, font: { size: 13 } } },
  },
};

const barOpts = {
  responsive: true,
  maintainAspectRatio: false,
  borderRadius: 8,
  plugins: { legend: { display: false } },
  scales: {
    x: { grid: { display: false }, ticks: { font: { size: 13 } } },
    y: { beginAtZero: true, ticks: { stepSize: 1, font: { size: 12 } }, grid: { color: 'rgba(0,0,0,0.04)' } },
  },
};

const pieOpts = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { position: 'bottom', labels: { padding: 16, usePointStyle: true, pointStyleWidth: 10, font: { size: 13 } } },
  },
};

const polarOpts = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { position: 'bottom', labels: { padding: 16, usePointStyle: true, pointStyleWidth: 10, font: { size: 13 } } },
  },
  scales: {
    r: { ticks: { stepSize: 1, display: false }, grid: { color: 'rgba(0,0,0,0.06)' } },
  },
};

const StatsPage = () => {
  const { onMenuToggle } = useOutletContext();
  const { isAdmin } = useAuth();

  const [myStats, setMyStats]   = useState(null);
  const [overview, setOverview] = useState(null);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data: my } = await statsAPI.getMyStats();
        setMyStats(my.data);

        if (isAdmin) {
          const { data: ov } = await statsAPI.getOverview();
          setOverview(ov.data);
        }
      } catch (err) {
        toast.error(getErrorMsg(err));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [isAdmin]);

  if (loading) return <Loader size="lg" text="Loading statistics…" />;

  /* ── helper: convert [{status:"todo",count:2}, …] → {todo:2, …} ── */
  const toMap = (arr, key) =>
    (arr || []).reduce((acc, row) => { acc[row[key]] = row.count; return acc; }, {});

  const statusMap   = toMap(myStats?.byStatus, 'status');
  const priorityMap = toMap(myStats?.byPriority, 'priority');
  const adminStatusMap = toMap(overview?.statusBreakdown, 'status');

  const todoCount       = statusMap.todo || 0;
  const inProgressCount = statusMap['in-progress'] || 0;
  const doneCount       = statusMap.done || 0;
  const totalCount      = myStats?.total || 0;

  /* ── 1) Doughnut — Status Distribution ── */
  const statusDoughnut = myStats?.byStatus?.length
    ? {
        labels: ['To Do', 'In Progress', 'Done'],
        datasets: [{
          data: [todoCount, inProgressCount, doneCount],
          backgroundColor: ['#6366f1', '#f59e0b', '#22c55e'],
          borderWidth: 0,
          hoverOffset: 6,
        }],
      }
    : null;

  /* ── 2) Bar — Priority Distribution ── */
  const priorityBar = myStats?.byPriority?.length
    ? {
        labels: ['High', 'Medium', 'Low'],
        datasets: [{
          label: 'Tasks',
          data: [priorityMap.high || 0, priorityMap.medium || 0, priorityMap.low || 0],
          backgroundColor: ['#ef4444', '#f59e0b', '#22c55e'],
          borderRadius: 8,
          barThickness: 44,
        }],
      }
    : null;

  /* ── 3) Pie — Completion Rate ── */
  const completionPie = totalCount > 0
    ? {
        labels: ['Completed', 'Pending'],
        datasets: [{
          data: [doneCount, totalCount - doneCount],
          backgroundColor: ['#22c55e', '#e5e7eb'],
          borderWidth: 2,
          borderColor: '#fff',
          hoverOffset: 8,
        }],
      }
    : null;

  /* ── 4) Polar Area — All Dimensions ── */
  const polarData = totalCount > 0
    ? {
        labels: ['To Do', 'In Progress', 'Done', 'High', 'Medium', 'Low'],
        datasets: [{
          data: [
            todoCount, inProgressCount, doneCount,
            priorityMap.high || 0, priorityMap.medium || 0, priorityMap.low || 0,
          ],
          backgroundColor: [
            'rgba(99,102,241,0.7)', 'rgba(245,158,11,0.7)', 'rgba(34,197,94,0.7)',
            'rgba(239,68,68,0.7)',  'rgba(251,191,36,0.7)',  'rgba(16,185,129,0.7)',
          ],
          borderWidth: 2,
          borderColor: '#fff',
        }],
      }
    : null;

  /* ── Admin Doughnut ── */
  const adminDoughnut = overview?.statusBreakdown?.length
    ? {
        labels: ['To Do', 'In Progress', 'Done'],
        datasets: [{
          data: [adminStatusMap.todo || 0, adminStatusMap['in-progress'] || 0, adminStatusMap.done || 0],
          backgroundColor: ['#6366f1', '#f59e0b', '#22c55e'],
          borderWidth: 0,
          hoverOffset: 6,
        }],
      }
    : null;

  return (
    <>
      <Navbar title="Statistics" subtitle="Your productivity at a glance" onMenuClick={onMenuToggle} />

      <div className="py-6 px-8 pb-10 max-w-[1320px] mx-auto max-md:p-4">

        {/* ─── Summary Cards ─── */}
        <h2 className="text-lg font-bold text-text-primary mt-0 mb-4">Overview</h2>
        {myStats && (
          <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4 mb-7">
            <StatsCard icon={<HiOutlineClipboardList />}  label="Total Tasks"  value={totalCount}       color="primary" />
            <StatsCard icon={<HiOutlineClipboardCheck />} label="To Do"        value={todoCount}        color="info" />
            <StatsCard icon={<HiOutlineClock />}          label="In Progress"  value={inProgressCount}  color="warning" />
            <StatsCard icon={<HiOutlineCheckCircle />}    label="Done"         value={doneCount}        color="success" />
          </div>
        )}

        {/* ─── 4 Charts Grid ─── */}
        <h2 className="text-lg font-bold text-text-primary mt-8 mb-4">Charts</h2>
        <div className="grid grid-cols-2 gap-5 mb-8 max-md:grid-cols-1 max-md:gap-4">
          {/* 1 — Doughnut: Status */}
          {statusDoughnut && (
            <div className="bg-card border border-border-custom rounded-2xl p-6 transition-shadow duration-200 ease-in-out hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
              <h3 className="text-base font-semibold text-text-primary mb-5">Status Distribution</h3>
              <div className="relative max-w-[320px] mx-auto h-[300px] max-[600px]:h-[240px]">
                <Doughnut data={statusDoughnut} options={doughnutOpts} />
              </div>
            </div>
          )}

          {/* 2 — Bar: Priority */}
          {priorityBar && (
            <div className="bg-card border border-border-custom rounded-2xl p-6 transition-shadow duration-200 ease-in-out hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
              <h3 className="text-base font-semibold text-text-primary mb-5">Priority Breakdown</h3>
              <div className="relative h-[280px] max-[600px]:h-[240px]">
                <Bar data={priorityBar} options={barOpts} />
              </div>
            </div>
          )}

          {/* 3 — Pie: Completion Rate */}
          {completionPie && (
            <div className="bg-card border border-border-custom rounded-2xl p-6 transition-shadow duration-200 ease-in-out hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
              <h3 className="text-base font-semibold text-text-primary mb-5">Completion Rate</h3>
              <div className="relative max-w-[320px] mx-auto h-[300px] max-[600px]:h-[240px]">
                <Pie data={completionPie} options={pieOpts} />
              </div>
            </div>
          )}

          {/* 4 — Polar Area: All Dimensions */}
          {polarData && (
            <div className="bg-card border border-border-custom rounded-2xl p-6 transition-shadow duration-200 ease-in-out hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
              <h3 className="text-base font-semibold text-text-primary mb-5">Task Overview</h3>
              <div className="relative max-w-[320px] mx-auto h-[300px] max-[600px]:h-[240px]">
                <PolarArea data={polarData} options={polarOpts} />
              </div>
            </div>
          )}
        </div>

        {/* ─── Admin Section ─── */}
        {isAdmin && overview && (
          <>
            <h2 className="text-lg font-bold text-text-primary mt-8 mb-4">Platform Overview (Admin)</h2>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4 mb-7">
              <StatsCard icon={<HiOutlineUsers />}         label="Total Users" value={overview.totalUsers} color="primary" />
              <StatsCard icon={<HiOutlineClipboardList />} label="Total Tasks" value={overview.totalTasks} color="info" />
              <StatsCard icon={<HiOutlineClock />}         label="In Progress" value={adminStatusMap['in-progress'] || 0} color="warning" />
              <StatsCard icon={<HiOutlineCheckCircle />}   label="Done"        value={adminStatusMap.done || 0} color="success" />
            </div>

            {adminDoughnut && (
              <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5 mb-8 max-md:grid-cols-1">
                <div className="bg-card border border-border-custom rounded-2xl p-6 transition-shadow duration-200 ease-in-out hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
                  <h3 className="text-base font-semibold text-text-primary mb-5">All Tasks by Status</h3>
                  <div className="relative max-w-[320px] mx-auto h-[300px] max-[600px]:h-[240px]">
                    <Doughnut data={adminDoughnut} options={doughnutOpts} />
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
};

export default StatsPage;
