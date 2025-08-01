import React, { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Bus, 
  Plus, 
  Edit3, 
  Trash2, 
  Users, 
  Route, 
  Clock,
  Fuel,
  CheckCircle,
  AlertCircle
} from "lucide-react";

export default function BusManagement() {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingBus, setEditingBus] = useState<any>(null);

  const buses = useQuery(api.buses.getAllBuses);
  const students = useQuery(api.students.getAllStudents);
  const createBus = useMutation(api.buses.createBus);
  const updateBus = useMutation(api.buses.updateBus);
  const removeBus = useMutation(api.buses.deleteBus);

  const [formData, setFormData] = useState({
    busNumber: "",
    driverName: "",
    capacity: 30,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingBus) {
        await updateBus({ id: editingBus._id, ...formData });
        toast.success("Bus updated successfully");
        setEditingBus(null);
      } else {
        await createBus(formData);
        toast.success("Bus added successfully");
      }
      setFormData({
        busNumber: "",
        driverName: "",
        capacity: 30,
      });
      setShowAddForm(false);
    } catch (error) {
      toast.error("Failed to save bus");
    }
  };

  const handleEdit = (bus: any) => {
    setEditingBus(bus);
    setFormData({
      busNumber: bus.busNumber,
      driverName: bus.driverName,
      capacity: bus.capacity,
    });
    setShowAddForm(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this bus? This will unassign all students.")) {
      try {
        await removeBus({ id: id as any });
        toast.success("Bus deleted successfully");
      } catch (error) {
        toast.error("Failed to delete bus");
      }
    }
  };

  const getUtilizationColor = (percentage: number) => {
    if (percentage >= 90) return "text-red-600 bg-red-100";
    if (percentage >= 70) return "text-yellow-600 bg-yellow-100";
    return "text-green-600 bg-green-100";
  };

  const getUtilizationStatus = (percentage: number) => {
    if (percentage >= 90) return "Nearly Full";
    if (percentage >= 70) return "Moderate";
    return "Available";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4"
      >
        <div>
          <h2 className="text-3xl font-display font-bold text-gray-900">Bus Fleet Management</h2>
          <p className="text-gray-600 mt-1">Manage your school bus fleet and monitor capacity</p>
        </div>
        
        <motion.button
          onClick={() => setShowAddForm(true)}
          className="btn-primary flex items-center space-x-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Plus size={16} />
          <span>Add Bus</span>
        </motion.button>
      </motion.div>

      {/* Fleet Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        {[
          {
            title: "Total Buses",
            value: buses?.length || 0,
            icon: Bus,
            color: "from-blue-500 to-blue-600"
          },
          {
            title: "Total Capacity",
            value: buses?.reduce((sum: number, bus: any) => sum + bus.capacity, 0) || 0,
            icon: Users,
            color: "from-green-500 to-green-600"
          },
          {
            title: "Students Assigned",
            value: buses?.reduce((sum: number, bus: any) => sum + (bus.currentStudents || 0), 0) || 0,
            icon: CheckCircle,
            color: "from-purple-500 to-purple-600"
          },
          {
            title: "Active Routes",
            value: buses?.filter((bus: any) => bus.routeDistance).length || 0,
            icon: Route,
            color: "from-orange-500 to-orange-600"
          }
        ].map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="card">
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="text-white" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </motion.div>

      {/* Add/Edit Form */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="card"
          >
            <h3 className="text-xl font-semibold mb-6">
              {editingBus ? "Edit Bus" : "Add New Bus"}
            </h3>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bus Number *
                </label>
                <input
                  type="text"
                  required
                  value={formData.busNumber}
                  onChange={(e) => setFormData({ ...formData, busNumber: e.target.value })}
                  placeholder="e.g., RJ-23-AB-1234"
                  className="input-field"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Driver Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.driverName}
                  onChange={(e) => setFormData({ ...formData, driverName: e.target.value })}
                  placeholder="Enter driver name"
                  className="input-field"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Capacity *
                </label>
                <input
                  type="number"
                  required
                  min="10"
                  max="100"
                  value={formData.capacity}
                  onChange={(e) => setFormData({ ...formData, capacity: parseInt(e.target.value) })}
                  className="input-field"
                />
              </div>
              
              <div className="md:col-span-3 flex gap-3">
                <motion.button
                  type="submit"
                  className="btn-primary"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {editingBus ? "Update Bus" : "Add Bus"}
                </motion.button>
                
                <motion.button
                  type="button"
                  onClick={() => {
                    setShowAddForm(false);
                    setEditingBus(null);
                    setFormData({
                      busNumber: "",
                      driverName: "",
                      capacity: 30,
                    });
                  }}
                  className="btn-secondary"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Cancel
                </motion.button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bus Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {buses && buses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {buses.map((bus: any, index: number) => {
                const utilizationPercentage = (bus.currentStudents || 0) / bus.capacity * 100;
                const busStudents = students?.filter((s: any) => s.busId === bus._id) || [];
                
                return (
                  <motion.div
                    key={bus._id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="card hover:shadow-xl transition-all duration-300"
                  >
                    {/* Bus Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-14 h-14 bg-gradient-to-r from-beige-500 to-beige-600 rounded-xl flex items-center justify-center">
                          <Bus className="text-white" size={24} />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{bus.busNumber}</h3>
                          <p className="text-sm text-gray-600">{bus.driverName}</p>
                        </div>
                      </div>
                      
                      <div className="flex space-x-2">
                        <motion.button
                          onClick={() => handleEdit(bus)}
                          className="text-beige-600 hover:text-beige-800 transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Edit3 size={16} />
                        </motion.button>
                        <motion.button
                          onClick={() => handleDelete(bus._id)}
                          className="text-red-600 hover:text-red-800 transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Trash2 size={16} />
                        </motion.button>
                      </div>
                    </div>

                    {/* Capacity Info */}
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Capacity:</span>
                        <span className="text-sm font-medium">{bus.capacity} students</span>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Current Load:</span>
                        <span className="text-sm font-medium">{bus.currentStudents || 0} students</span>
                      </div>
                      
                      {/* Progress Bar */}
                      <div className="space-y-2">
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <motion.div
                            className="bg-gradient-to-r from-beige-500 to-beige-600 h-3 rounded-full transition-all duration-500"
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.min(utilizationPercentage, 100)}%` }}
                          />
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-xs text-gray-500">
                            {utilizationPercentage.toFixed(0)}% Full
                          </span>
                          <span className={`text-xs px-2 py-1 rounded-full font-medium ${getUtilizationColor(utilizationPercentage)}`}>
                            {getUtilizationStatus(utilizationPercentage)}
                          </span>
                        </div>
                      </div>

                      {/* Route Info */}
                      {bus.routeDistance && (
                        <div className="pt-3 border-t border-gray-200 space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <Route size={14} className="text-gray-400" />
                              <span className="text-sm text-gray-600">Route Distance:</span>
                            </div>
                            <span className="text-sm font-medium">{bus.routeDistance.toFixed(1)} km</span>
                          </div>
                          
                          {bus.routeDuration && (
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <Clock size={14} className="text-gray-400" />
                                <span className="text-sm text-gray-600">Duration:</span>
                              </div>
                              <span className="text-sm font-medium">{Math.round(bus.routeDuration)} min</span>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Students List */}
                      {busStudents.length > 0 && (
                        <div className="pt-3 border-t border-gray-200">
                          <div className="flex items-center space-x-2 mb-2">
                            <Users size={14} className="text-gray-400" />
                            <span className="text-sm font-medium text-gray-700">
                              Assigned Students ({busStudents.length})
                            </span>
                          </div>
                          <div className="max-h-24 overflow-y-auto space-y-1">
                            {busStudents.slice(0, 3).map((student: any) => (
                              <div key={student._id} className="text-xs text-gray-600 bg-gray-50 rounded px-2 py-1">
                                {student.name} - {student.grade || student.class || 'N/A'}
                              </div>
                            ))}
                            {busStudents.length > 3 && (
                              <div className="text-xs text-gray-500 italic">
                                +{busStudents.length - 3} more students
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Bus className="text-gray-400" size={40} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Buses Found</h3>
            <p className="text-gray-500 mb-6">Add your first bus to start managing your fleet</p>
            <motion.button
              onClick={() => setShowAddForm(true)}
              className="btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Add Your First Bus
            </motion.button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
