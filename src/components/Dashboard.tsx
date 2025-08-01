import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { Users, Bus, Route, MapPin, TrendingUp, Clock, AlertTriangle } from 'lucide-react';

interface DashboardProps {
  onNavigate: (page: string) => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const students = useQuery(api.students.getAllStudents) || [];
  const buses = useQuery(api.buses.getAllBuses) || [];
  const routes = useQuery(api.routes.getAllRoutes) || [];
  const school = useQuery(api.school.getSchool);

  const totalStudents = students.length;
  const assignedStudents = students.filter(s => s.busId).length;
  const unassignedStudents = totalStudents - assignedStudents;
  const totalBuses = buses.length;
  const activeBuses = buses.filter(b => b.currentStudents > 0).length;
  const totalRoutes = routes.length;
  const optimizedRoutes = routes.filter(r => r.optimized).length;

  const stats = [
    {
      title: 'Total Students',
      value: totalStudents,
      icon: Users,
      color: 'blue',
      subtitle: `${assignedStudents} assigned, ${unassignedStudents} unassigned`,
      onClick: () => onNavigate('students')
    },
    {
      title: 'Active Buses',
      value: `${activeBuses}/${totalBuses}`,
      icon: Bus,
      color: 'green',
      subtitle: `${totalBuses - activeBuses} available`,
      onClick: () => onNavigate('buses')
    },
    {
      title: 'Routes',
      value: totalRoutes,
      icon: Route,
      color: 'purple',
      subtitle: `${optimizedRoutes} AI optimized`,
      onClick: () => onNavigate('route-optimization')
    },
    {
      title: 'School Setup',
      value: school ? 'Complete' : 'Pending',
      icon: MapPin,
      color: school ? 'green' : 'red',
      subtitle: school ? 'Location configured' : 'Setup required',
      onClick: () => onNavigate('school-setup')
    }
  ];

  const recentActivities = [
    { action: 'Student added', details: 'John Doe added to system', time: '2 hours ago' },
    { action: 'Route optimized', details: 'Bus #101 route updated', time: '4 hours ago' },
    { action: 'Bus assigned', details: 'Bus #102 assigned to route', time: '1 day ago' },
  ];

  const alerts = [
    ...(unassignedStudents > 0 ? [{
      type: 'warning' as const,
      message: `${unassignedStudents} students need bus assignment`,
      action: () => onNavigate('students')
    }] : []),
    ...(!school ? [{
      type: 'error' as const,
      message: 'School location not configured',
      action: () => onNavigate('school-setup')
    }] : []),
    ...(totalBuses === 0 ? [{
      type: 'warning' as const,
      message: 'No buses added to the system',
      action: () => onNavigate('buses')
    }] : []),
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Overview of your school bus management system</p>
      </div>

      {/* Alerts */}
      {alerts.length > 0 && (
        <div className="space-y-3">
          {alerts.map((alert, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg border-l-4 cursor-pointer hover:bg-opacity-80 transition-colors ${
                alert.type === 'error'
                  ? 'bg-red-50 border-red-400 text-red-700'
                  : 'bg-yellow-50 border-yellow-400 text-yellow-700'
              }`}
              onClick={alert.action}
            >
              <div className="flex items-center">
                <AlertTriangle className="h-5 w-5 mr-2" />
                <span className="font-medium">{alert.message}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="card hover:shadow-xl transition-shadow cursor-pointer"
            onClick={stat.onClick}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                <p className="text-xs text-gray-500 mt-1">{stat.subtitle}</p>
              </div>
              <div className={`p-3 rounded-full bg-${stat.color}-100`}>
                <stat.icon className={`h-6 w-6 text-${stat.color}-600`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button
              onClick={() => onNavigate('students')}
              className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center">
                <Users className="h-5 w-5 text-blue-600 mr-3" />
                <div>
                  <p className="font-medium">Manage Students</p>
                  <p className="text-sm text-gray-500">Add, edit, or import student data</p>
                </div>
              </div>
            </button>
            
            <button
              onClick={() => onNavigate('buses')}
              className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center">
                <Bus className="h-5 w-5 text-green-600 mr-3" />
                <div>
                  <p className="font-medium">Manage Buses</p>
                  <p className="text-sm text-gray-500">Add buses and assign drivers</p>
                </div>
              </div>
            </button>
            
            <button
              onClick={() => onNavigate('route-optimization')}
              className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center">
                <TrendingUp className="h-5 w-5 text-purple-600 mr-3" />
                <div>
                  <p className="font-medium">Optimize Routes</p>
                  <p className="text-sm text-gray-500">Use AI to create efficient routes</p>
                </div>
              </div>
            </button>
            
            <button
              onClick={() => onNavigate('map')}
              className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center">
                <MapPin className="h-5 w-5 text-red-600 mr-3" />
                <div>
                  <p className="font-medium">View Map</p>
                  <p className="text-sm text-gray-500">Visualize routes and locations</p>
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivities.length > 0 ? (
              recentActivities.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="flex-shrink-0 w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{activity.action}</p>
                    <p className="text-sm text-gray-600">{activity.details}</p>
                    <p className="text-xs text-gray-500 mt-1 flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Clock className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p>No recent activity</p>
                <p className="text-sm">Start by adding students or buses</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* System Overview */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">System Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Users className="h-8 w-8 text-blue-600" />
            </div>
            <h4 className="font-medium text-gray-900">Students</h4>
            <p className="text-sm text-gray-600 mt-1">
              {totalStudents} total students registered
            </p>
            <div className="mt-2">
              <div className="bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{ width: `${totalStudents > 0 ? (assignedStudents / totalStudents) * 100 : 0}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {totalStudents > 0 ? Math.round((assignedStudents / totalStudents) * 100) : 0}% assigned to buses
              </p>
            </div>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Bus className="h-8 w-8 text-green-600" />
            </div>
            <h4 className="font-medium text-gray-900">Fleet</h4>
            <p className="text-sm text-gray-600 mt-1">
              {totalBuses} buses in fleet
            </p>
            <div className="mt-2">
              <div className="bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-600 h-2 rounded-full"
                  style={{ width: `${totalBuses > 0 ? (activeBuses / totalBuses) * 100 : 0}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {totalBuses > 0 ? Math.round((activeBuses / totalBuses) * 100) : 0}% actively used
              </p>
            </div>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Route className="h-8 w-8 text-purple-600" />
            </div>
            <h4 className="font-medium text-gray-900">Routes</h4>
            <p className="text-sm text-gray-600 mt-1">
              {totalRoutes} routes created
            </p>
            <div className="mt-2">
              <div className="bg-gray-200 rounded-full h-2">
                <div
                  className="bg-purple-600 h-2 rounded-full"
                  style={{ width: `${totalRoutes > 0 ? (optimizedRoutes / totalRoutes) * 100 : 0}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {totalRoutes > 0 ? Math.round((optimizedRoutes / totalRoutes) * 100) : 0}% AI optimized
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
