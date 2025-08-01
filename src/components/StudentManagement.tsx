import { useState, useRef } from 'react';
import { useQuery, useMutation, useAction } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { toast } from 'sonner';
import { Plus, Edit, Trash2, MapPin, User, Phone, Mail, Upload, Download, FileText } from 'lucide-react';

export default function StudentManagement() {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState<any>(null);
  const [showCSVImport, setShowCSVImport] = useState(false);
  const [csvFile, setCsvFile] = useState<File | null>(null);
  const [isImporting, setIsImporting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    grade: '',
    class: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    parentName: '',
    parentPhone: '',
    parentEmail: '',
  });

  const students = useQuery(api.students.getAllStudents) || [];
  const buses = useQuery(api.buses.getAllBuses) || [];
  
  const createStudent = useMutation(api.students.createStudent);
  const updateStudent = useMutation(api.students.updateStudent);
  const deleteStudent = useMutation(api.students.deleteStudent);
  const geocodeAddress = useAction(api.geocoding.geocodeAddress);
  const importCSV = useAction(api.csvImport.importStudentsFromCSV);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Geocode the address
      const geocoded = await geocodeAddress({
        address: formData.address,
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
      });

      const studentData = {
        ...formData,
        latitude: geocoded.latitude,
        longitude: geocoded.longitude,
      };

      if (editingStudent) {
        await updateStudent({
          id: editingStudent._id,
          ...studentData,
        });
        toast.success('Student updated successfully!');
        setEditingStudent(null);
      } else {
        await createStudent(studentData);
        toast.success('Student added successfully!');
        setShowAddForm(false);
      }

      setFormData({
        name: '',
        grade: '',
        class: '',
        address: '',
        city: '',
        state: '',
        pincode: '',
        parentName: '',
        parentPhone: '',
        parentEmail: '',
      });
    } catch (error) {
      console.error('Error saving student:', error);
      toast.error('Failed to save student. Please check the address and try again.');
    }
  };

  const handleCSVImport = async () => {
    if (!csvFile) {
      toast.error('Please select a CSV file');
      return;
    }

    setIsImporting(true);
    try {
      const csvText = await csvFile.text();
      const result = await importCSV({ csvData: csvText });
      
      toast.success(`Import completed! ${result.success} students added successfully.`);
      
      if (result.errors.length > 0) {
        console.warn('Import errors:', result.errors);
        toast.warning(`${result.errors.length} rows had errors. Check console for details.`);
      }
      
      setShowCSVImport(false);
      setCsvFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (error) {
      console.error('CSV import error:', error);
      toast.error('Failed to import CSV file');
    } finally {
      setIsImporting(false);
    }
  };

  const downloadCSVTemplate = () => {
    const csvContent = `name,grade,class,address,city,state,pincode,parentName,parentPhone,parentEmail
John Doe,5th Grade,5A,123 Main St,Springfield,IL,62701,Jane Doe,555-0123,jane@example.com
Mary Smith,6th Grade,6B,456 Oak Ave,Springfield,IL,62702,Bob Smith,555-0124,bob@example.com`;
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'students_template.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleEdit = (student: any) => {
    setEditingStudent(student);
    setFormData({
      name: student.name || '',
      grade: student.grade || '',
      class: student.class || '',
      address: student.address || '',
      city: student.city || '',
      state: student.state || '',
      pincode: student.pincode || '',
      parentName: student.parentName || '',
      parentPhone: student.parentPhone || '',
      parentEmail: student.parentEmail || '',
    });
    setShowAddForm(true);
  };

  const handleDelete = async (studentId: string) => {
    if (confirm('Are you sure you want to delete this student?')) {
      try {
        await deleteStudent({ id: studentId as any });
        toast.success('Student deleted successfully!');
      } catch (error) {
        toast.error('Failed to delete student');
      }
    }
  };

  const resetForm = () => {
    setShowAddForm(false);
    setEditingStudent(null);
    setFormData({
      name: '',
      grade: '',
      class: '',
      address: '',
      city: '',
      state: '',
      pincode: '',
      parentName: '',
      parentPhone: '',
      parentEmail: '',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Student Management</h1>
          <p className="text-gray-600 mt-2">Manage student information and locations</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={() => setShowCSVImport(true)}
            className="btn-secondary flex items-center"
          >
            <Upload className="h-5 w-5 mr-2" />
            Import CSV
          </button>
          <button
            onClick={() => setShowAddForm(true)}
            className="btn-primary flex items-center"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add Student
          </button>
        </div>
      </div>

      {/* CSV Import Modal */}
      {showCSVImport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Import Students from CSV</h3>
              <button
                onClick={() => setShowCSVImport(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 mb-2">
                  Upload a CSV file with student information. Required columns: name, address, city, state, pincode
                </p>
                <button
                  onClick={downloadCSVTemplate}
                  className="text-blue-600 hover:text-blue-800 text-sm flex items-center"
                >
                  <Download className="h-4 w-4 mr-1" />
                  Download Template
                </button>
              </div>

              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".csv"
                  onChange={(e) => setCsvFile(e.target.files?.[0] || null)}
                  className="input-field"
                />
              </div>

              {csvFile && (
                <div className="bg-blue-50 p-3 rounded-lg">
                  <div className="flex items-center">
                    <FileText className="h-4 w-4 text-blue-600 mr-2" />
                    <span className="text-sm text-blue-800">{csvFile.name}</span>
                  </div>
                </div>
              )}

              <div className="flex space-x-3">
                <button
                  onClick={handleCSVImport}
                  disabled={!csvFile || isImporting}
                  className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isImporting ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Importing...
                    </div>
                  ) : (
                    'Import Students'
                  )}
                </button>
                <button
                  onClick={() => setShowCSVImport(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Form */}
      {showAddForm && (
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">
              {editingStudent ? 'Edit Student' : 'Add New Student'}
            </h3>
            <button
              onClick={resetForm}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Student Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input-field"
                  placeholder="Enter student name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Grade
                </label>
                <input
                  type="text"
                  value={formData.grade}
                  onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                  className="input-field"
                  placeholder="e.g., 5th Grade"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Class
                </label>
                <input
                  type="text"
                  value={formData.class}
                  onChange={(e) => setFormData({ ...formData, class: e.target.value })}
                  className="input-field"
                  placeholder="e.g., 5A"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Address *
                </label>
                <input
                  type="text"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="input-field"
                  placeholder="Street address"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  City *
                </label>
                <input
                  type="text"
                  required
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="input-field"
                  placeholder="City"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  State *
                </label>
                <input
                  type="text"
                  required
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  className="input-field"
                  placeholder="State"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Pincode *
                </label>
                <input
                  type="text"
                  required
                  value={formData.pincode}
                  onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                  className="input-field"
                  placeholder="Pincode"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Parent Name
                </label>
                <input
                  type="text"
                  value={formData.parentName}
                  onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                  className="input-field"
                  placeholder="Parent/Guardian name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Parent Phone
                </label>
                <input
                  type="tel"
                  value={formData.parentPhone}
                  onChange={(e) => setFormData({ ...formData, parentPhone: e.target.value })}
                  className="input-field"
                  placeholder="Phone number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Parent Email
                </label>
                <input
                  type="email"
                  value={formData.parentEmail}
                  onChange={(e) => setFormData({ ...formData, parentEmail: e.target.value })}
                  className="input-field"
                  placeholder="Email address"
                />
              </div>
            </div>

            <div className="flex space-x-3">
              <button type="submit" className="btn-primary">
                {editingStudent ? 'Update Student' : 'Add Student'}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Students List */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">All Students ({students.length})</h3>
        
        {students.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <User className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No students added yet</p>
            <p className="text-sm">Click "Add Student" or "Import CSV" to get started</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Student</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Grade/Class</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Address</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Parent Contact</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Bus Assignment</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => {
                  const assignedBus = buses.find(bus => bus._id === student.busId);
                  return (
                    <tr key={student._id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                            <User className="h-4 w-4 text-blue-600" />
                          </div>
                          <div className="ml-3">
                            <p className="font-medium text-gray-900">{student.name}</p>
                            {student.latitude && student.longitude && (
                              <div className="flex items-center text-xs text-green-600">
                                <MapPin className="h-3 w-3 mr-1" />
                                Located
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-sm text-gray-900">{student.grade || 'N/A'}</p>
                        <p className="text-xs text-gray-500">{student.class || 'N/A'}</p>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-sm text-gray-900">{student.address}</p>
                        <p className="text-xs text-gray-500">{student.city}, {student.state} {student.pincode}</p>
                      </td>
                      <td className="py-3 px-4">
                        {student.parentName && (
                          <div className="space-y-1">
                            <p className="text-sm text-gray-900">{student.parentName}</p>
                            {student.parentPhone && (
                              <div className="flex items-center text-xs text-gray-500">
                                <Phone className="h-3 w-3 mr-1" />
                                {student.parentPhone}
                              </div>
                            )}
                            {student.parentEmail && (
                              <div className="flex items-center text-xs text-gray-500">
                                <Mail className="h-3 w-3 mr-1" />
                                {student.parentEmail}
                              </div>
                            )}
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        {assignedBus ? (
                          <div>
                            <p className="text-sm font-medium text-green-700">
                              Bus {assignedBus.busNumber}
                            </p>
                            {student.pickupOrder && (
                              <p className="text-xs text-gray-500">
                                Stop #{student.pickupOrder}
                              </p>
                            )}
                            {student.estimatedPickupTime && (
                              <p className="text-xs text-gray-500">
                                ETA: {student.estimatedPickupTime}
                              </p>
                            )}
                          </div>
                        ) : (
                          <span className="text-sm text-gray-500">Unassigned</span>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleEdit(student)}
                            className="text-blue-600 hover:text-blue-800"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(student._id)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
