import React, { useState, useEffect } from "react";
import { useMutation, useQuery, useAction } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { 
  School, 
  MapPin, 
  Save, 
  CheckCircle, 
  AlertCircle,
  Navigation,
  Globe
} from "lucide-react";

export default function SchoolSetup() {
  const [isGeocoding, setIsGeocoding] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const school = useQuery(api.school.getSchool);
  const createOrUpdateSchool = useMutation(api.school.createOrUpdateSchool);
  const geocodeAddress = useAction(api.geocodingBypass.geocodeAddressBypass);

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    city: "",
    state: "Rajasthan",
    pincode: "",
  });

  useEffect(() => {
    if (school) {
      setFormData({
        name: school.name,
        address: school.address,
        city: school.city,
        state: school.state,
        pincode: school.pincode,
      });
    }
  }, [school]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    try {
      await createOrUpdateSchool({
        ...formData,
        latitude: school?.latitude,
        longitude: school?.longitude,
      });
      toast.success("School information saved successfully");
    } catch (error) {
      toast.error("Failed to save school information");
    } finally {
      setIsSaving(false);
    }
  };

  const handleGeocode = async () => {
    if (!formData.address || !formData.city || !formData.state || !formData.pincode) {
      toast.error("Please fill in all address fields before geocoding");
      return;
    }

    setIsGeocoding(true);
    try {
      const result = await geocodeAddress({
        address: formData.address,
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
      });

      if (result.success && result.latitude && result.longitude) {
        await createOrUpdateSchool({
          ...formData,
          latitude: result.latitude,
          longitude: result.longitude,
        });
        toast.success("School location geocoded successfully");
      } else {
        toast.error(result.error || "Failed to geocode address");
      }
    } catch (error) {
      toast.error("Failed to geocode school address");
    } finally {
      setIsGeocoding(false);
    }
  };

  const isGeocoded = school?.latitude && school?.longitude;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center space-x-4"
      >
        <div className="w-12 h-12 bg-gradient-to-r from-beige-500 to-beige-600 rounded-xl flex items-center justify-center">
          <School className="text-white" size={24} />
        </div>
        <div>
          <h2 className="text-3xl font-display font-bold text-gray-900">School Setup</h2>
          <p className="text-gray-600">Configure your school information and location</p>
        </div>
      </motion.div>

      {/* Status Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              school ? 'bg-green-100' : 'bg-yellow-100'
            }`}>
              {school ? (
                <CheckCircle className="text-green-600" size={20} />
              ) : (
                <AlertCircle className="text-yellow-600" size={20} />
              )}
            </div>
            <div>
              <p className="text-sm text-gray-600">School Info</p>
              <p className="font-semibold text-gray-900">
                {school ? 'Configured' : 'Pending'}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-3">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              isGeocoded ? 'bg-green-100' : 'bg-yellow-100'
            }`}>
              {isGeocoded ? (
                <MapPin className="text-green-600" size={20} />
              ) : (
                <Navigation className="text-yellow-600" size={20} />
              )}
            </div>
            <div>
              <p className="text-sm text-gray-600">Location</p>
              <p className="font-semibold text-gray-900">
                {isGeocoded ? 'Geocoded' : 'Not Geocoded'}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Globe className="text-blue-600" size={20} />
            </div>
            <div>
              <p className="text-sm text-gray-600">System Status</p>
              <p className="font-semibold text-gray-900">Active</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* School Information Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-gray-900">School Information</h3>
          {isGeocoded && (
            <div className="flex items-center space-x-2 text-green-600">
              <CheckCircle size={16} />
              <span className="text-sm font-medium">Location Verified</span>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              School Name *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter your school name"
              className="input-field"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Complete Address *
            </label>
            <textarea
              required
              rows={3}
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              placeholder="Enter complete school address"
              className="input-field resize-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                City *
              </label>
              <input
                type="text"
                required
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                placeholder="Enter city"
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                State *
              </label>
              <select
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                className="input-field"
              >
                <option value="Rajasthan">Rajasthan</option>
                <option value="Delhi">Delhi</option>
                <option value="Maharashtra">Maharashtra</option>
                <option value="Gujarat">Gujarat</option>
                <option value="Punjab">Punjab</option>
                <option value="Haryana">Haryana</option>
                <option value="Uttar Pradesh">Uttar Pradesh</option>
                <option value="Karnataka">Karnataka</option>
                <option value="Tamil Nadu">Tamil Nadu</option>
                <option value="West Bengal">West Bengal</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Pincode *
              </label>
              <input
                type="text"
                required
                pattern="[0-9]{6}"
                value={formData.pincode}
                onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                placeholder="6-digit pincode"
                className="input-field"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <motion.button
              type="submit"
              disabled={isSaving}
              className="btn-primary flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Save size={16} />
              <span>{isSaving ? "Saving..." : "Save School Info"}</span>
            </motion.button>

            <motion.button
              type="button"
              onClick={handleGeocode}
              disabled={isGeocoding || !formData.address}
              className="btn-secondary flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <MapPin size={16} />
              <span>{isGeocoding ? "Geocoding..." : "Geocode Location"}</span>
            </motion.button>
          </div>
        </form>
      </motion.div>

      {/* Location Information */}
      {isGeocoded && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card"
        >
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Location Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Latitude
              </label>
              <div className="input-field bg-gray-50">
                {school?.latitude?.toFixed(6)}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Longitude
              </label>
              <div className="input-field bg-gray-50">
                {school?.longitude?.toFixed(6)}
              </div>
            </div>
          </div>
          <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center space-x-2">
              <CheckCircle className="text-green-600" size={16} />
              <span className="text-sm font-medium text-green-800">
                Location successfully geocoded and ready for route optimization
              </span>
            </div>
          </div>
        </motion.div>
      )}

      {/* Setup Guide */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="card"
      >
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Setup Guide</h3>
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
              school ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-600'
            }`}>
              1
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Enter School Information</h4>
              <p className="text-sm text-gray-600">
                Provide your school's name and complete address details
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
              isGeocoded ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-600'
            }`}>
              2
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Geocode Location</h4>
              <p className="text-sm text-gray-600">
                Convert your address to GPS coordinates for accurate route planning
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center text-xs font-bold">
              3
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Add Students & Buses</h4>
              <p className="text-sm text-gray-600">
                Import student data and configure your bus fleet
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center text-xs font-bold">
              4
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Optimize Routes</h4>
              <p className="text-sm text-gray-600">
                Create efficient pickup routes using AI-powered optimization
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
