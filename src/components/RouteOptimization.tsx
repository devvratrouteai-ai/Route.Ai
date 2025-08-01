import { useState, useEffect } from 'react';
import { useQuery, useMutation, useAction } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { toast } from 'sonner';
import { MapPin, Clock, Route, Zap, Brain, TrendingUp } from 'lucide-react';

export default function RouteOptimization() {
  const [selectedBus, setSelectedBus] = useState<string>('');
  const [selectedStudents, setSelectedStudents] = useState<string[]>([]);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizationResult, setOptimizationResult] = useState<any>(null);
  const [routeInsights, setRouteInsights] = useState<any>(null);

  const buses = useQuery(api.buses.getAllBuses) || [];
  const students = useQuery(api.students.getAllStudents) || [];
  const school = useQuery(api.school.getSchool);
  const routes = useQuery(api.routes.getAllRoutes) || [];

  const optimizeRoute = useAction(api.aiRouteOptimizer.optimizeRouteWithAI);
  const generateInsights = useAction(api.aiRouteOptimizer.generateRouteInsights);

  const unassignedStudents = students.filter(student => !student.busId);
  const busStudents = selectedBus 
    ? students.filter(student => student.busId === selectedBus)
    : [];

  const handleOptimizeRoute = async () => {
    if (!selectedBus || selectedStudents.length === 0) {
      toast.error('Please select a bus and at least one student');
      return;
    }

    if (!school || !school.latitude || !school.longitude) {
      toast.error('Please set up school location first');
      return;
    }

    setIsOptimizing(true);
    try {
      const result = await optimizeRoute({
        busId: selectedBus as any,
        studentIds: selectedStudents as any,
        schoolLocation: {
          latitude: school.latitude,
          longitude: school.longitude,
        },
      });

      setOptimizationResult(result);
      toast.success('Route optimized successfully!');

      // Generate insights for the new route
      if (result.routeId) {
        const insights = await generateInsights({ routeId: result.routeId });
        setRouteInsights(insights);
      }
    } catch (error) {
      console.error('Route optimization error:', error);
      toast.error('Failed to optimize route');
    } finally {
      setIsOptimizing(false);
    }
  };

  const handleStudentToggle = (studentId: string) => {
    setSelectedStudents(prev => 
      prev.includes(studentId)
        ? prev.filter(id => id !== studentId)
        : [...prev, studentId]
    );
  };

  const selectedBusData = buses.find(bus => bus._id === selectedBus);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">AI Route Optimization</h1>
          <p className="text-gray-600 mt-2">Optimize bus routes using AI for maximum efficiency</p>
        </div>
        <div className="flex items-center space-x-2 text-blue-600">
          <Brain className="h-6 w-6" />
          <span className="font-medium">AI Powered</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bus Selection */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <Route className="h-5 w-5 mr-2 text-blue-600" />
            Select Bus
          </h3>
          <select
            value={selectedBus}
            onChange={(e) => setSelectedBus(e.target.value)}
            className="input-field mb-4"
          >
            <option value="">Choose a bus...</option>
            {buses.map((bus) => (
              <option key={bus._id} value={bus._id}>
                Bus {bus.busNumber} - {bus.driverName}
              </option>
            ))}
          </select>

          {selectedBusData && (
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-medium text-blue-900">Bus Details</h4>
              <p className="text-sm text-blue-700">
                Capacity: {selectedBusData.capacity} students
              </p>
              <p className="text-sm text-blue-700">
                Current: {selectedBusData.currentStudents} students
              </p>
              <p className="text-sm text-blue-700">
                Available: {selectedBusData.capacity - selectedBusData.currentStudents} seats
              </p>
            </div>
          )}
        </div>

        {/* Student Selection */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <MapPin className="h-5 w-5 mr-2 text-green-600" />
            Select Students
          </h3>
          
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {selectedBus && busStudents.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-700 mb-2">Currently Assigned:</h4>
                {busStudents.map((student) => (
                  <label key={student._id} className="flex items-center space-x-2 p-2 bg-yellow-50 rounded">
                    <input
                      type="checkbox"
                      checked={selectedStudents.includes(student._id)}
                      onChange={() => handleStudentToggle(student._id)}
                      className="rounded"
                    />
                    <span className="text-sm">
                      {student.name} - {student.address}, {student.city}
                    </span>
                  </label>
                ))}
              </div>
            )}

            {unassignedStudents.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-700 mb-2">Unassigned Students:</h4>
                {unassignedStudents.map((student) => (
                  <label key={student._id} className="flex items-center space-x-2 p-2 hover:bg-gray-50 rounded">
                    <input
                      type="checkbox"
                      checked={selectedStudents.includes(student._id)}
                      onChange={() => handleStudentToggle(student._id)}
                      className="rounded"
                    />
                    <span className="text-sm">
                      {student.name} - {student.address}, {student.city}
                    </span>
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className="mt-4 p-3 bg-gray-50 rounded">
            <p className="text-sm text-gray-600">
              Selected: {selectedStudents.length} students
            </p>
          </div>
        </div>

        {/* Optimization Controls */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <Zap className="h-5 w-5 mr-2 text-yellow-600" />
            Optimize Route
          </h3>
          
          <button
            onClick={handleOptimizeRoute}
            disabled={isOptimizing || !selectedBus || selectedStudents.length === 0}
            className="btn-primary w-full mb-4 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isOptimizing ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Optimizing...
              </div>
            ) : (
              <div className="flex items-center justify-center">
                <Brain className="h-4 w-4 mr-2" />
                Optimize with AI
              </div>
            )}
          </button>

          {!school?.latitude && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-sm text-red-700">
                ⚠️ Please set up school location in School Setup first
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Optimization Results */}
      {optimizationResult && (
        <div className="card">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <TrendingUp className="h-5 w-5 mr-2 text-green-600" />
            Optimization Results
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-medium text-blue-900">Total Distance</h4>
              <p className="text-2xl font-bold text-blue-700">
                {optimizationResult.totalDistance} km
              </p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-medium text-green-900">Total Duration</h4>
              <p className="text-2xl font-bold text-green-700">
                {optimizationResult.totalDuration} min
              </p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <h4 className="font-medium text-purple-900">Stops</h4>
              <p className="text-2xl font-bold text-purple-700">
                {optimizationResult.optimizedRoute.length}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-medium text-gray-900">Optimized Pickup Order:</h4>
            {optimizationResult.optimizedRoute
              .sort((a: any, b: any) => a.order - b.order)
              .map((waypoint: any, index: number) => {
                const student = students.find(s => s._id === waypoint.studentId);
                return (
                  <div key={waypoint.studentId} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">
                      {waypoint.order}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{student?.name}</p>
                      <p className="text-sm text-gray-600">{student?.address}, {student?.city}</p>
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <Clock className="h-4 w-4 mr-1" />
                      {waypoint.estimatedTime}
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* AI Insights */}
      {routeInsights && (
        <div className="card">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <Brain className="h-5 w-5 mr-2 text-purple-600" />
            AI Route Insights
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-medium text-green-900">Route Efficiency</h4>
              <p className="text-2xl font-bold text-green-700">
                {routeInsights.routeEfficiency}%
              </p>
              <p className="text-sm text-green-600">Capacity utilization</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-medium text-blue-900">Avg Stop Time</h4>
              <p className="text-2xl font-bold text-blue-700">
                {routeInsights.averageStopTime} min
              </p>
              <p className="text-sm text-blue-600">Per pickup location</p>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">AI Analysis:</h4>
            <div className="text-sm text-gray-700 whitespace-pre-line">
              {routeInsights.insights}
            </div>
          </div>
        </div>
      )}

      {/* Existing Routes */}
      {routes.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Existing Routes</h3>
          <div className="space-y-3">
            {routes.map((route) => {
              const bus = buses.find(b => b._id === route.busId);
              return (
                <div key={route._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">Bus {bus?.busNumber} - {bus?.driverName}</p>
                    <p className="text-sm text-gray-600">
                      {route.waypoints.length} stops • {route.totalDistance} km • {route.totalDuration} min
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    {route.optimized && (
                      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                        AI Optimized
                      </span>
                    )}
                    <button
                      onClick={() => generateInsights({ routeId: route._id }).then(setRouteInsights)}
                      className="text-blue-600 hover:text-blue-800 text-sm"
                    >
                      View Insights
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
