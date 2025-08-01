import React, { useState, useEffect } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { motion } from 'framer-motion';
import { 
  Map, 
  MapPin, 
  Navigation, 
  School,
  Users,
  Route,
  Zap,
  Brain,
  Target,
  Clock,
  CheckCircle,
  AlertTriangle,
  Bus,
  Activity,
  TrendingUp,
  Cpu
} from 'lucide-react';

// Real student data with coordinates and routes
const STUDENT_DATA = [
  // Gokulpura & Jaipur Road (50 students)
  { id: 'stu1000', name: 'Student 1000', address: 'House 210, Gokulpura & Jaipur Road', latitude: 27.617836, longitude: 75.147208, route: 'Gokulpura & Jaipur Road', class: '10th A', busAssigned: true },
  { id: 'stu1001', name: 'Student 1001', address: 'House 58, Gokulpura & Jaipur Road', latitude: 27.631433, longitude: 75.155087, route: 'Gokulpura & Jaipur Road', class: '9th B', busAssigned: true },
  { id: 'stu1002', name: 'Student 1002', address: 'House 62, Gokulpura & Jaipur Road', latitude: 27.618636, longitude: 75.144363, route: 'Gokulpura & Jaipur Road', class: '8th A', busAssigned: true },
  { id: 'stu1003', name: 'Student 1003', address: 'House 113, Gokulpura & Jaipur Road', latitude: 27.623396, longitude: 75.154198, route: 'Gokulpura & Jaipur Road', class: '10th B', busAssigned: true },
  { id: 'stu1004', name: 'Student 1004', address: 'House 180, Gokulpura & Jaipur Road', latitude: 27.630303, longitude: 75.147828, route: 'Gokulpura & Jaipur Road', class: '9th A', busAssigned: true },
  { id: 'stu1005', name: 'Student 1005', address: 'House 125, Gokulpura & Jaipur Road', latitude: 27.614174, longitude: 75.153906, route: 'Gokulpura & Jaipur Road', class: '8th B', busAssigned: true },
  { id: 'stu1006', name: 'Student 1006', address: 'House 282, Gokulpura & Jaipur Road', latitude: 27.618395, longitude: 75.147471, route: 'Gokulpura & Jaipur Road', class: '10th A', busAssigned: true },
  { id: 'stu1007', name: 'Student 1007', address: 'House 172, Gokulpura & Jaipur Road', latitude: 27.626917, longitude: 75.146361, route: 'Gokulpura & Jaipur Road', class: '9th B', busAssigned: true },
  { id: 'stu1008', name: 'Student 1008', address: 'House 169, Gokulpura & Jaipur Road', latitude: 27.622118, longitude: 75.155826, route: 'Gokulpura & Jaipur Road', class: '8th A', busAssigned: true },
  { id: 'stu1009', name: 'Student 1009', address: 'House 119, Gokulpura & Jaipur Road', latitude: 27.615879, longitude: 75.14588, route: 'Gokulpura & Jaipur Road', class: '10th B', busAssigned: true },
  { id: 'stu1010', name: 'Student 1010', address: 'House 39, Gokulpura & Jaipur Road', latitude: 27.62284, longitude: 75.138286, route: 'Gokulpura & Jaipur Road', class: '9th A', busAssigned: false },
  { id: 'stu1011', name: 'Student 1011', address: 'House 195, Gokulpura & Jaipur Road', latitude: 27.622928, longitude: 75.148961, route: 'Gokulpura & Jaipur Road', class: '8th B', busAssigned: false },
  { id: 'stu1012', name: 'Student 1012', address: 'House 148, Gokulpura & Jaipur Road', latitude: 27.629743, longitude: 75.148329, route: 'Gokulpura & Jaipur Road', class: '10th A', busAssigned: false },
  { id: 'stu1013', name: 'Student 1013', address: 'House 165, Gokulpura & Jaipur Road', latitude: 27.616036, longitude: 75.155201, route: 'Gokulpura & Jaipur Road', class: '9th B', busAssigned: false },
  { id: 'stu1014', name: 'Student 1014', address: 'House 21, Gokulpura & Jaipur Road', latitude: 27.626481, longitude: 75.15525, route: 'Gokulpura & Jaipur Road', class: '8th A', busAssigned: false },
  { id: 'stu1015', name: 'Student 1015', address: 'House 94, Gokulpura & Jaipur Road', latitude: 27.61715, longitude: 75.148423, route: 'Gokulpura & Jaipur Road', class: '10th B', busAssigned: false },
  { id: 'stu1016', name: 'Student 1016', address: 'House 13, Gokulpura & Jaipur Road', latitude: 27.616915, longitude: 75.138688, route: 'Gokulpura & Jaipur Road', class: '9th A', busAssigned: false },
  { id: 'stu1017', name: 'Student 1017', address: 'House 296, Gokulpura & Jaipur Road', latitude: 27.618043, longitude: 75.147825, route: 'Gokulpura & Jaipur Road', class: '8th B', busAssigned: false },
  { id: 'stu1018', name: 'Student 1018', address: 'House 222, Gokulpura & Jaipur Road', latitude: 27.614815, longitude: 75.140662, route: 'Gokulpura & Jaipur Road', class: '10th A', busAssigned: false },
  { id: 'stu1019', name: 'Student 1019', address: 'House 21, Gokulpura & Jaipur Road', latitude: 27.623458, longitude: 75.152617, route: 'Gokulpura & Jaipur Road', class: '9th B', busAssigned: false },

  // Radhakisanpura (50 students)
  { id: 'stu1050', name: 'Student 1050', address: 'House 35, Radhakisanpura', latitude: 27.621083, longitude: 75.150244, route: 'Radhakisanpura', class: '8th A', busAssigned: true },
  { id: 'stu1051', name: 'Student 1051', address: 'House 34, Radhakisanpura', latitude: 27.619329, longitude: 75.149703, route: 'Radhakisanpura', class: '10th B', busAssigned: true },
  { id: 'stu1052', name: 'Student 1052', address: 'House 101, Radhakisanpura', latitude: 27.613609, longitude: 75.164342, route: 'Radhakisanpura', class: '9th A', busAssigned: true },
  { id: 'stu1053', name: 'Student 1053', address: 'House 47, Radhakisanpura', latitude: 27.607321, longitude: 75.164211, route: 'Radhakisanpura', class: '8th B', busAssigned: true },
  { id: 'stu1054', name: 'Student 1054', address: 'House 158, Radhakisanpura', latitude: 27.6178, longitude: 75.15824, route: 'Radhakisanpura', class: '10th A', busAssigned: true },
  { id: 'stu1055', name: 'Student 1055', address: 'House 35, Radhakisanpura', latitude: 27.61191, longitude: 75.152228, route: 'Radhakisanpura', class: '9th B', busAssigned: true },
  { id: 'stu1056', name: 'Student 1056', address: 'House 74, Radhakisanpura', latitude: 27.611032, longitude: 75.154037, route: 'Radhakisanpura', class: '8th A', busAssigned: true },
  { id: 'stu1057', name: 'Student 1057', address: 'House 290, Radhakisanpura', latitude: 27.613193, longitude: 75.153386, route: 'Radhakisanpura', class: '10th B', busAssigned: true },
  { id: 'stu1058', name: 'Student 1058', address: 'House 43, Radhakisanpura', latitude: 27.622163, longitude: 75.145809, route: 'Radhakisanpura', class: '9th A', busAssigned: true },
  { id: 'stu1059', name: 'Student 1059', address: 'House 59, Radhakisanpura', latitude: 27.614962, longitude: 75.15432, route: 'Radhakisanpura', class: '8th B', busAssigned: true },
  { id: 'stu1060', name: 'Student 1060', address: 'House 220, Radhakisanpura', latitude: 27.605358, longitude: 75.160147, route: 'Radhakisanpura', class: '10th A', busAssigned: false },
  { id: 'stu1061', name: 'Student 1061', address: 'House 280, Radhakisanpura', latitude: 27.605704, longitude: 75.149205, route: 'Radhakisanpura', class: '9th B', busAssigned: false },
  { id: 'stu1062', name: 'Student 1062', address: 'House 76, Radhakisanpura', latitude: 27.614243, longitude: 75.152565, route: 'Radhakisanpura', class: '8th A', busAssigned: false },
  { id: 'stu1063', name: 'Student 1063', address: 'House 117, Radhakisanpura', latitude: 27.62291, longitude: 75.147271, route: 'Radhakisanpura', class: '10th B', busAssigned: false },
  { id: 'stu1064', name: 'Student 1064', address: 'House 273, Radhakisanpura', latitude: 27.620353, longitude: 75.145538, route: 'Radhakisanpura', class: '9th A', busAssigned: false },
  { id: 'stu1065', name: 'Student 1065', address: 'House 46, Radhakisanpura', latitude: 27.615685, longitude: 75.154393, route: 'Radhakisanpura', class: '8th B', busAssigned: false },
  { id: 'stu1066', name: 'Student 1066', address: 'House 71, Radhakisanpura', latitude: 27.616673, longitude: 75.146728, route: 'Radhakisanpura', class: '10th A', busAssigned: false },
  { id: 'stu1067', name: 'Student 1067', address: 'House 187, Radhakisanpura', latitude: 27.617635, longitude: 75.153142, route: 'Radhakisanpura', class: '9th B', busAssigned: false },
  { id: 'stu1068', name: 'Student 1068', address: 'House 255, Radhakisanpura', latitude: 27.612515, longitude: 75.157365, route: 'Radhakisanpura', class: '8th A', busAssigned: false },
  { id: 'stu1069', name: 'Student 1069', address: 'House 81, Radhakisanpura', latitude: 27.615869, longitude: 75.15463, route: 'Radhakisanpura', class: '10th B', busAssigned: false },

  // Near RTO (50 students)
  { id: 'stu1100', name: 'Student 1100', address: 'House 266, Near RTO', latitude: 27.607018, longitude: 75.135207, route: 'Near RTO', class: '9th A', busAssigned: true },
  { id: 'stu1101', name: 'Student 1101', address: 'House 83, Near RTO', latitude: 27.611145, longitude: 75.143083, route: 'Near RTO', class: '8th B', busAssigned: true },
  { id: 'stu1102', name: 'Student 1102', address: 'House 249, Near RTO', latitude: 27.613561, longitude: 75.138875, route: 'Near RTO', class: '10th A', busAssigned: true },
  { id: 'stu1103', name: 'Student 1103', address: 'House 252, Near RTO', latitude: 27.603318, longitude: 75.141495, route: 'Near RTO', class: '9th B', busAssigned: true },
  { id: 'stu1104', name: 'Student 1104', address: 'House 249, Near RTO', latitude: 27.603714, longitude: 75.140153, route: 'Near RTO', class: '8th A', busAssigned: true },
  { id: 'stu1105', name: 'Student 1105', address: 'House 283, Near RTO', latitude: 27.612603, longitude: 75.135597, route: 'Near RTO', class: '10th B', busAssigned: true },
  { id: 'stu1106', name: 'Student 1106', address: 'House 287, Near RTO', latitude: 27.612634, longitude: 75.145507, route: 'Near RTO', class: '9th A', busAssigned: true },
  { id: 'stu1107', name: 'Student 1107', address: 'House 25, Near RTO', latitude: 27.620956, longitude: 75.135818, route: 'Near RTO', class: '8th B', busAssigned: true },
  { id: 'stu1108', name: 'Student 1108', address: 'House 15, Near RTO', latitude: 27.612456, longitude: 75.143118, route: 'Near RTO', class: '10th A', busAssigned: true },
  { id: 'stu1109', name: 'Student 1109', address: 'House 101, Near RTO', latitude: 27.618132, longitude: 75.140795, route: 'Near RTO', class: '9th B', busAssigned: true },
  { id: 'stu1110', name: 'Student 1110', address: 'House 299, Near RTO', latitude: 27.614738, longitude: 75.13976, route: 'Near RTO', class: '8th A', busAssigned: false },
  { id: 'stu1111', name: 'Student 1111', address: 'House 201, Near RTO', latitude: 27.608797, longitude: 75.126365, route: 'Near RTO', class: '10th B', busAssigned: false },
  { id: 'stu1112', name: 'Student 1112', address: 'House 22, Near RTO', latitude: 27.605946, longitude: 75.142422, route: 'Near RTO', class: '9th A', busAssigned: false },
  { id: 'stu1113', name: 'Student 1113', address: 'House 216, Near RTO', latitude: 27.60519, longitude: 75.143031, route: 'Near RTO', class: '8th B', busAssigned: false },
  { id: 'stu1114', name: 'Student 1114', address: 'House 29, Near RTO', latitude: 27.619113, longitude: 75.130621, route: 'Near RTO', class: '10th A', busAssigned: false },
  { id: 'stu1115', name: 'Student 1115', address: 'House 150, Near RTO', latitude: 27.603639, longitude: 75.143985, route: 'Near RTO', class: '9th B', busAssigned: false },
  { id: 'stu1116', name: 'Student 1116', address: 'House 12, Near RTO', latitude: 27.620467, longitude: 75.135693, route: 'Near RTO', class: '8th A', busAssigned: false },
  { id: 'stu1117', name: 'Student 1117', address: 'House 96, Near RTO', latitude: 27.610651, longitude: 75.136227, route: 'Near RTO', class: '10th B', busAssigned: false },
  { id: 'stu1118', name: 'Student 1118', address: 'House 125, Near RTO', latitude: 27.610992, longitude: 75.131971, route: 'Near RTO', class: '9th A', busAssigned: false },
  { id: 'stu1119', name: 'Student 1119', address: 'House 258, Near RTO', latitude: 27.607386, longitude: 75.127227, route: 'Near RTO', class: '8th B', busAssigned: false },

  // Dataramgarh & Dhod (50 students)
  { id: 'stu1150', name: 'Student 1150', address: 'House 153, Dataramgarh & Dhod', latitude: 27.490121, longitude: 75.263855, route: 'Dataramgarh & Dhod', class: '10th A', busAssigned: true },
  { id: 'stu1151', name: 'Student 1151', address: 'House 9, Dataramgarh & Dhod', latitude: 27.483536, longitude: 75.273285, route: 'Dataramgarh & Dhod', class: '9th B', busAssigned: true },
  { id: 'stu1152', name: 'Student 1152', address: 'House 53, Dataramgarh & Dhod', latitude: 27.483536, longitude: 75.269717, route: 'Dataramgarh & Dhod', class: '8th A', busAssigned: true },
  { id: 'stu1153', name: 'Student 1153', address: 'House 224, Dataramgarh & Dhod', latitude: 27.492298, longitude: 75.258251, route: 'Dataramgarh & Dhod', class: '10th B', busAssigned: true },
  { id: 'stu1154', name: 'Student 1154', address: 'House 91, Dataramgarh & Dhod', latitude: 27.499226, longitude: 75.271679, route: 'Dataramgarh & Dhod', class: '9th A', busAssigned: true },
  { id: 'stu1155', name: 'Student 1155', address: 'House 15, Dataramgarh & Dhod', latitude: 27.494701, longitude: 75.260986, route: 'Dataramgarh & Dhod', class: '8th B', busAssigned: true },
  { id: 'stu1156', name: 'Student 1156', address: 'House 117, Dataramgarh & Dhod', latitude: 27.494348, longitude: 75.27495, route: 'Dataramgarh & Dhod', class: '10th A', busAssigned: true },
  { id: 'stu1157', name: 'Student 1157', address: 'House 289, Dataramgarh & Dhod', latitude: 27.494537, longitude: 75.273715, route: 'Dataramgarh & Dhod', class: '9th B', busAssigned: true },
  { id: 'stu1158', name: 'Student 1158', address: 'House 48, Dataramgarh & Dhod', latitude: 27.487726, longitude: 75.271526, route: 'Dataramgarh & Dhod', class: '8th A', busAssigned: true },
  { id: 'stu1159', name: 'Student 1159', address: 'House 207, Dataramgarh & Dhod', latitude: 27.48389, longitude: 75.255828, route: 'Dataramgarh & Dhod', class: '10th B', busAssigned: true },
  { id: 'stu1160', name: 'Student 1160', address: 'House 252, Dataramgarh & Dhod', latitude: 27.500812, longitude: 75.259067, route: 'Dataramgarh & Dhod', class: '9th A', busAssigned: false },
  { id: 'stu1161', name: 'Student 1161', address: 'House 63, Dataramgarh & Dhod', latitude: 27.497604, longitude: 75.261143, route: 'Dataramgarh & Dhod', class: '8th B', busAssigned: false },
  { id: 'stu1162', name: 'Student 1162', address: 'House 116, Dataramgarh & Dhod', latitude: 27.490919, longitude: 75.268552, route: 'Dataramgarh & Dhod', class: '10th A', busAssigned: false },
  { id: 'stu1163', name: 'Student 1163', address: 'House 65, Dataramgarh & Dhod', latitude: 27.494733, longitude: 75.260262, route: 'Dataramgarh & Dhod', class: '9th B', busAssigned: false },
  { id: 'stu1164', name: 'Student 1164', address: 'House 180, Dataramgarh & Dhod', latitude: 27.489237, longitude: 75.257157, route: 'Dataramgarh & Dhod', class: '8th A', busAssigned: false },
  { id: 'stu1165', name: 'Student 1165', address: 'House 285, Dataramgarh & Dhod', latitude: 27.484156, longitude: 75.258118, route: 'Dataramgarh & Dhod', class: '10th B', busAssigned: false },
  { id: 'stu1166', name: 'Student 1166', address: 'House 59, Dataramgarh & Dhod', latitude: 27.485247, longitude: 75.261813, route: 'Dataramgarh & Dhod', class: '9th A', busAssigned: false },
  { id: 'stu1167', name: 'Student 1167', address: 'House 192, Dataramgarh & Dhod', latitude: 27.494636, longitude: 75.262337, route: 'Dataramgarh & Dhod', class: '8th B', busAssigned: false },
  { id: 'stu1168', name: 'Student 1168', address: 'House 169, Dataramgarh & Dhod', latitude: 27.485057, longitude: 75.271808, route: 'Dataramgarh & Dhod', class: '10th A', busAssigned: false },
  { id: 'stu1169', name: 'Student 1169', address: 'House 287, Dataramgarh & Dhod', latitude: 27.482442, longitude: 75.261867, route: 'Dataramgarh & Dhod', class: '9th B', busAssigned: false },

  // Nawalgarh & Piparli (50 students)
  { id: 'stu1200', name: 'Student 1200', address: 'House 68, Nawalgarh & Piparli', latitude: 27.647317, longitude: 75.18509, route: 'Nawalgarh & Piparli', class: '8th A', busAssigned: true },
  { id: 'stu1201', name: 'Student 1201', address: 'House 218, Nawalgarh & Piparli', latitude: 27.645547, longitude: 75.179744, route: 'Nawalgarh & Piparli', class: '10th B', busAssigned: true },
  { id: 'stu1202', name: 'Student 1202', address: 'House 72, Nawalgarh & Piparli', latitude: 27.6323, longitude: 75.188549, route: 'Nawalgarh & Piparli', class: '9th A', busAssigned: true },
  { id: 'stu1203', name: 'Student 1203', address: 'House 250, Nawalgarh & Piparli', latitude: 27.639668, longitude: 75.181787, route: 'Nawalgarh & Piparli', class: '8th B', busAssigned: true },
  { id: 'stu1204', name: 'Student 1204', address: 'House 291, Nawalgarh & Piparli', latitude: 27.630172, longitude: 75.183637, route: 'Nawalgarh & Piparli', class: '10th A', busAssigned: true },
  { id: 'stu1205', name: 'Student 1205', address: 'House 70, Nawalgarh & Piparli', latitude: 27.631288, longitude: 75.184876, route: 'Nawalgarh & Piparli', class: '9th B', busAssigned: true },
  { id: 'stu1206', name: 'Student 1206', address: 'House 95, Nawalgarh & Piparli', latitude: 27.647976, longitude: 75.18709, route: 'Nawalgarh & Piparli', class: '8th A', busAssigned: true },
  { id: 'stu1207', name: 'Student 1207', address: 'House 277, Nawalgarh & Piparli', latitude: 27.641249, longitude: 75.192681, route: 'Nawalgarh & Piparli', class: '10th B', busAssigned: true },
  { id: 'stu1208', name: 'Student 1208', address: 'House 267, Nawalgarh & Piparli', latitude: 27.647598, longitude: 75.175434, route: 'Nawalgarh & Piparli', class: '9th A', busAssigned: true },
  { id: 'stu1209', name: 'Student 1209', address: 'House 298, Nawalgarh & Piparli', latitude: 27.649633, longitude: 75.176781, route: 'Nawalgarh & Piparli', class: '8th B', busAssigned: true },
  { id: 'stu1210', name: 'Student 1210', address: 'House 174, Nawalgarh & Piparli', latitude: 27.631045, longitude: 75.179014, route: 'Nawalgarh & Piparli', class: '10th A', busAssigned: false },
  { id: 'stu1211', name: 'Student 1211', address: 'House 41, Nawalgarh & Piparli', latitude: 27.649337, longitude: 75.182532, route: 'Nawalgarh & Piparli', class: '9th B', busAssigned: false },
  { id: 'stu1212', name: 'Student 1212', address: 'House 109, Nawalgarh & Piparli', latitude: 27.64206, longitude: 75.180569, route: 'Nawalgarh & Piparli', class: '8th A', busAssigned: false },
  { id: 'stu1213', name: 'Student 1213', address: 'House 8, Nawalgarh & Piparli', latitude: 27.647858, longitude: 75.18434, route: 'Nawalgarh & Piparli', class: '10th B', busAssigned: false },
  { id: 'stu1214', name: 'Student 1214', address: 'House 200, Nawalgarh & Piparli', latitude: 27.638983, longitude: 75.173102, route: 'Nawalgarh & Piparli', class: '9th A', busAssigned: false },
  { id: 'stu1215', name: 'Student 1215', address: 'House 211, Nawalgarh & Piparli', latitude: 27.647385, longitude: 75.187213, route: 'Nawalgarh & Piparli', class: '8th B', busAssigned: false },
  { id: 'stu1216', name: 'Student 1216', address: 'House 135, Nawalgarh & Piparli', latitude: 27.631395, longitude: 75.183281, route: 'Nawalgarh & Piparli', class: '10th A', busAssigned: false },
  { id: 'stu1217', name: 'Student 1217', address: 'House 36, Nawalgarh & Piparli', latitude: 27.644762, longitude: 75.182279, route: 'Nawalgarh & Piparli', class: '9th B', busAssigned: false },
  { id: 'stu1218', name: 'Student 1218', address: 'House 218, Nawalgarh & Piparli', latitude: 27.635175, longitude: 75.184632, route: 'Nawalgarh & Piparli', class: '8th A', busAssigned: false },
  { id: 'stu1219', name: 'Student 1219', address: 'House 1, Nawalgarh & Piparli', latitude: 27.645197, longitude: 75.175323, route: 'Nawalgarh & Piparli', class: '10th B', busAssigned: false },

  // Salasar & Fatehpur (50 students)
  { id: 'stu1250', name: 'Student 1250', address: 'House 217, Salasar & Fatehpur', latitude: 28.002023, longitude: 74.967352, route: 'Salasar & Fatehpur', class: '9th A', busAssigned: true },
  { id: 'stu1251', name: 'Student 1251', address: 'House 247, Salasar & Fatehpur', latitude: 27.997004, longitude: 74.951672, route: 'Salasar & Fatehpur', class: '8th B', busAssigned: true },
  { id: 'stu1252', name: 'Student 1252', address: 'House 283, Salasar & Fatehpur', latitude: 27.989984, longitude: 74.952692, route: 'Salasar & Fatehpur', class: '10th A', busAssigned: true },
  { id: 'stu1253', name: 'Student 1253', address: 'House 218, Salasar & Fatehpur', latitude: 27.99318, longitude: 74.969932, route: 'Salasar & Fatehpur', class: '9th B', busAssigned: true },
  { id: 'stu1254', name: 'Student 1254', address: 'House 263, Salasar & Fatehpur', latitude: 27.992669, longitude: 74.957755, route: 'Salasar & Fatehpur', class: '8th A', busAssigned: true },
  { id: 'stu1255', name: 'Student 1255', address: 'House 230, Salasar & Fatehpur', latitude: 28.001725, longitude: 74.96308, route: 'Salasar & Fatehpur', class: '10th B', busAssigned: true },
  { id: 'stu1256', name: 'Student 1256', address: 'House 203, Salasar & Fatehpur', latitude: 27.99223, longitude: 74.955577, route: 'Salasar & Fatehpur', class: '9th A', busAssigned: true },
  { id: 'stu1257', name: 'Student 1257', address: 'House 289, Salasar & Fatehpur', latitude: 27.995389, longitude: 74.95048, route: 'Salasar & Fatehpur', class: '8th B', busAssigned: true },
  { id: 'stu1258', name: 'Student 1258', address: 'House 134, Salasar & Fatehpur', latitude: 27.984728, longitude: 74.959765, route: 'Salasar & Fatehpur', class: '10th A', busAssigned: true },
  { id: 'stu1259', name: 'Student 1259', address: 'House 20, Salasar & Fatehpur', latitude: 28.001721, longitude: 74.951164, route: 'Salasar & Fatehpur', class: '9th B', busAssigned: true },
  { id: 'stu1260', name: 'Student 1260', address: 'House 298, Salasar & Fatehpur', latitude: 28.001516, longitude: 74.95014, route: 'Salasar & Fatehpur', class: '8th A', busAssigned: false },
  { id: 'stu1261', name: 'Student 1261', address: 'House 140, Salasar & Fatehpur', latitude: 27.992381, longitude: 74.965884, route: 'Salasar & Fatehpur', class: '10th B', busAssigned: false },
  { id: 'stu1262', name: 'Student 1262', address: 'House 181, Salasar & Fatehpur', latitude: 27.990906, longitude: 74.969751, route: 'Salasar & Fatehpur', class: '9th A', busAssigned: false },
  { id: 'stu1263', name: 'Student 1263', address: 'House 11, Salasar & Fatehpur', latitude: 27.999049, longitude: 74.96336, route: 'Salasar & Fatehpur', class: '8th B', busAssigned: false },
  { id: 'stu1264', name: 'Student 1264', address: 'House 75, Salasar & Fatehpur', latitude: 27.985824, longitude: 74.961771, route: 'Salasar & Fatehpur', class: '10th A', busAssigned: false },
  { id: 'stu1265', name: 'Student 1265', address: 'House 10, Salasar & Fatehpur', latitude: 27.998452, longitude: 74.962019, route: 'Salasar & Fatehpur', class: '9th B', busAssigned: false },
  { id: 'stu1266', name: 'Student 1266', address: 'House 204, Salasar & Fatehpur', latitude: 27.992978, longitude: 74.958002, route: 'Salasar & Fatehpur', class: '8th A', busAssigned: false },
  { id: 'stu1267', name: 'Student 1267', address: 'House 121, Salasar & Fatehpur', latitude: 27.984341, longitude: 74.95937, route: 'Salasar & Fatehpur', class: '10th B', busAssigned: false },
  { id: 'stu1268', name: 'Student 1268', address: 'House 192, Salasar & Fatehpur', latitude: 27.98994, longitude: 74.954097, route: 'Salasar & Fatehpur', class: '9th A', busAssigned: false },
  { id: 'stu1269', name: 'Student 1269', address: 'House 32, Salasar & Fatehpur', latitude: 27.993325, longitude: 74.954049, route: 'Salasar & Fatehpur', class: '8th B', busAssigned: false },

  // Subhash Chowk & Market (50 students)
  { id: 'stu1300', name: 'Student 1300', address: 'House 54, Subhash Chowk & Market', latitude: 27.624706, longitude: 75.138577, route: 'Subhash Chowk & Market', class: '10th A', busAssigned: true },
  { id: 'stu1301', name: 'Student 1301', address: 'House 239, Subhash Chowk & Market', latitude: 27.607009, longitude: 75.140861, route: 'Subhash Chowk & Market', class: '9th B', busAssigned: true },
  { id: 'stu1302', name: 'Student 1302', address: 'House 97, Subhash Chowk & Market', latitude: 27.62252, longitude: 75.149017, route: 'Subhash Chowk & Market', class: '8th A', busAssigned: true },
  { id: 'stu1303', name: 'Student 1303', address: 'House 128, Subhash Chowk & Market', latitude: 27.609222, longitude: 75.147431, route: 'Subhash Chowk & Market', class: '10th B', busAssigned: true },
  { id: 'stu1304', name: 'Student 1304', address: 'House 22, Subhash Chowk & Market', latitude: 27.615026, longitude: 75.150048, route: 'Subhash Chowk & Market', class: '9th A', busAssigned: true },
  { id: 'stu1305', name: 'Student 1305', address: 'House 154, Subhash Chowk & Market', latitude: 27.605049, longitude: 75.145702, route: 'Subhash Chowk & Market', class: '8th B', busAssigned: true },
  { id: 'stu1306', name: 'Student 1306', address: 'House 229, Subhash Chowk & Market', latitude: 27.622051, longitude: 75.145917, route: 'Subhash Chowk & Market', class: '10th A', busAssigned: true },
  { id: 'stu1307', name: 'Student 1307', address: 'House 49, Subhash Chowk & Market', latitude: 27.605617, longitude: 75.152936, route: 'Subhash Chowk & Market', class: '9th B', busAssigned: true },
  { id: 'stu1308', name: 'Student 1308', address: 'House 193, Subhash Chowk & Market', latitude: 27.617552, longitude: 75.138477, route: 'Subhash Chowk & Market', class: '8th A', busAssigned: true },
  { id: 'stu1309', name: 'Student 1309', address: 'House 118, Subhash Chowk & Market', latitude: 27.613863, longitude: 75.135857, route: 'Subhash Chowk & Market', class: '10th B', busAssigned: true },
  { id: 'stu1310', name: 'Student 1310', address: 'House 8, Subhash Chowk & Market', latitude: 27.615633, longitude: 75.138485, route: 'Subhash Chowk & Market', class: '9th A', busAssigned: false },
  { id: 'stu1311', name: 'Student 1311', address: 'House 233, Subhash Chowk & Market', latitude: 27.617963, longitude: 75.136813, route: 'Subhash Chowk & Market', class: '8th B', busAssigned: false },
  { id: 'stu1312', name: 'Student 1312', address: 'House 225, Subhash Chowk & Market', latitude: 27.622945, longitude: 75.140581, route: 'Subhash Chowk & Market', class: '10th A', busAssigned: false },
  { id: 'stu1313', name: 'Student 1313', address: 'House 127, Subhash Chowk & Market', latitude: 27.611463, longitude: 75.137458, route: 'Subhash Chowk & Market', class: '9th B', busAssigned: false },
  { id: 'stu1314', name: 'Student 1314', address: 'House 12, Subhash Chowk & Market', latitude: 27.618853, longitude: 75.152206, route: 'Subhash Chowk & Market', class: '8th A', busAssigned: false },
  { id: 'stu1315', name: 'Student 1315', address: 'House 251, Subhash Chowk & Market', latitude: 27.623751, longitude: 75.148929, route: 'Subhash Chowk & Market', class: '10th B', busAssigned: false },
  { id: 'stu1316', name: 'Student 1316', address: 'House 227, Subhash Chowk & Market', latitude: 27.624338, longitude: 75.145496, route: 'Subhash Chowk & Market', class: '9th A', busAssigned: false },
  { id: 'stu1317', name: 'Student 1317', address: 'House 130, Subhash Chowk & Market', latitude: 27.6197, longitude: 75.151486, route: 'Subhash Chowk & Market', class: '8th B', busAssigned: false },
  { id: 'stu1318', name: 'Student 1318', address: 'House 188, Subhash Chowk & Market', latitude: 27.606357, longitude: 75.14789, route: 'Subhash Chowk & Market', class: '10th A', busAssigned: false },
  { id: 'stu1319', name: 'Student 1319', address: 'House 172, Subhash Chowk & Market', latitude: 27.622954, longitude: 75.147453, route: 'Subhash Chowk & Market', class: '9th B', busAssigned: false },

  // Palwas & Police Line (50 students)
  { id: 'stu1350', name: 'Student 1350', address: 'House 204, Palwas & Police Line', latitude: 27.624087, longitude: 75.129596, route: 'Palwas & Police Line', class: '8th A', busAssigned: true },
  { id: 'stu1351', name: 'Student 1351', address: 'House 40, Palwas & Police Line', latitude: 27.616993, longitude: 75.127756, route: 'Palwas & Police Line', class: '10th B', busAssigned: true },
  { id: 'stu1352', name: 'Student 1352', address: 'House 270, Palwas & Police Line', latitude: 27.625529, longitude: 75.128224, route: 'Palwas & Police Line', class: '9th A', busAssigned: true },
  { id: 'stu1353', name: 'Student 1353', address: 'House 14, Palwas & Police Line', latitude: 27.614419, longitude: 75.143818, route: 'Palwas & Police Line', class: '8th B', busAssigned: true },
  { id: 'stu1354', name: 'Student 1354', address: 'House 61, Palwas & Police Line', latitude: 27.624416, longitude: 75.145431, route: 'Palwas & Police Line', class: '10th A', busAssigned: true },
  { id: 'stu1355', name: 'Student 1355', address: 'House 55, Palwas & Police Line', latitude: 27.628425, longitude: 75.13076, route: 'Palwas & Police Line', class: '9th B', busAssigned: true },
  { id: 'stu1356', name: 'Student 1356', address: 'House 242, Palwas & Police Line', latitude: 27.630353, longitude: 75.13253, route: 'Palwas & Police Line', class: '8th A', busAssigned: true },
  { id: 'stu1357', name: 'Student 1357', address: 'House 51, Palwas & Police Line', latitude: 27.619762, longitude: 75.133416, route: 'Palwas & Police Line', class: '10th B', busAssigned: true },
  { id: 'stu1358', name: 'Student 1358', address: 'House 236, Palwas & Police Line', latitude: 27.621875, longitude: 75.126348, route: 'Palwas & Police Line', class: '9th A', busAssigned: true },
  { id: 'stu1359', name: 'Student 1359', address: 'House 169, Palwas & Police Line', latitude: 27.628876, longitude: 75.126409, route: 'Palwas & Police Line', class: '8th B', busAssigned: true },
  { id: 'stu1360', name: 'Student 1360', address: 'House 144, Palwas & Police Line', latitude: 27.616867, longitude: 75.136617, route: 'Palwas & Police Line', class: '10th A', busAssigned: false },
  { id: 'stu1361', name: 'Student 1361', address: 'House 263, Palwas & Police Line', latitude: 27.612303, longitude: 75.140621, route: 'Palwas & Police Line', class: '9th B', busAssigned: false },
  { id: 'stu1362', name: 'Student 1362', address: 'House 266, Palwas & Police Line', latitude: 27.619616, longitude: 75.132196, route: 'Palwas & Police Line', class: '8th A', busAssigned: false },
  { id: 'stu1363', name: 'Student 1363', address: 'House 89, Palwas & Police Line', latitude: 27.618552, longitude: 75.133987, route: 'Palwas & Police Line', class: '10th B', busAssigned: false },
  { id: 'stu1364', name: 'Student 1364', address: 'House 179, Palwas & Police Line', latitude: 27.624146, longitude: 75.143485, route: 'Palwas & Police Line', class: '9th A', busAssigned: false },
  { id: 'stu1365', name: 'Student 1365', address: 'House 236, Palwas & Police Line', latitude: 27.624239, longitude: 75.141223, route: 'Palwas & Police Line', class: '8th B', busAssigned: false },
  { id: 'stu1366', name: 'Student 1366', address: 'House 38, Palwas & Police Line', latitude: 27.618064, longitude: 75.141525, route: 'Palwas & Police Line', class: '10th A', busAssigned: false },
  { id: 'stu1367', name: 'Student 1367', address: 'House 126, Palwas & Police Line', latitude: 27.621262, longitude: 75.139322, route: 'Palwas & Police Line', class: '9th B', busAssigned: false },
  { id: 'stu1368', name: 'Student 1368', address: 'House 23, Palwas & Police Line', latitude: 27.615957, longitude: 75.131981, route: 'Palwas & Police Line', class: '8th A', busAssigned: false },
  { id: 'stu1369', name: 'Student 1369', address: 'House 224, Palwas & Police Line', latitude: 27.630053, longitude: 75.145623, route: 'Palwas & Police Line', class: '10th B', busAssigned: false },

  // Others (55 students)
  { id: 'stu1400', name: 'Student 1400', address: 'House 187, Others', latitude: 27.519861, longitude: 75.321249, route: 'Others', class: '9th A', busAssigned: true },
  { id: 'stu1401', name: 'Student 1401', address: 'House 227, Others', latitude: 27.523024, longitude: 75.317556, route: 'Others', class: '8th B', busAssigned: true },
  { id: 'stu1402', name: 'Student 1402', address: 'House 67, Others', latitude: 27.521929, longitude: 75.310964, route: 'Others', class: '10th A', busAssigned: true },
  { id: 'stu1403', name: 'Student 1403', address: 'House 104, Others', latitude: 27.523409, longitude: 75.327362, route: 'Others', class: '9th B', busAssigned: true },
  { id: 'stu1404', name: 'Student 1404', address: 'House 60, Others', latitude: 27.515908, longitude: 75.328638, route: 'Others', class: '8th A', busAssigned: true },
  { id: 'stu1405', name: 'Student 1405', address: 'House 193, Others', latitude: 27.515571, longitude: 75.319742, route: 'Others', class: '10th B', busAssigned: true },
  { id: 'stu1406', name: 'Student 1406', address: 'House 169, Others', latitude: 27.520428, longitude: 75.313587, route: 'Others', class: '9th A', busAssigned: true },
  { id: 'stu1407', name: 'Student 1407', address: 'House 2, Others', latitude: 27.527046, longitude: 75.320448, route: 'Others', class: '8th B', busAssigned: true },
  { id: 'stu1408', name: 'Student 1408', address: 'House 48, Others', latitude: 27.515793, longitude: 75.329533, route: 'Others', class: '10th A', busAssigned: true },
  { id: 'stu1409', name: 'Student 1409', address: 'House 219, Others', latitude: 27.510208, longitude: 75.326935, route: 'Others', class: '9th B', busAssigned: true },
  { id: 'stu1410', name: 'Student 1410', address: 'House 25, Others', latitude: 27.523833, longitude: 75.323692, route: 'Others', class: '8th A', busAssigned: false },
  { id: 'stu1411', name: 'Student 1411', address: 'House 244, Others', latitude: 27.510051, longitude: 75.317871, route: 'Others', class: '10th B', busAssigned: false },
  { id: 'stu1412', name: 'Student 1412', address: 'House 157, Others', latitude: 27.520198, longitude: 75.327458, route: 'Others', class: '9th A', busAssigned: false },
  { id: 'stu1413', name: 'Student 1413', address: 'House 163, Others', latitude: 27.514684, longitude: 75.314181, route: 'Others', class: '8th B', busAssigned: false },
  { id: 'stu1414', name: 'Student 1414', address: 'House 68, Others', latitude: 27.518735, longitude: 75.31675, route: 'Others', class: '10th A', busAssigned: false },
  { id: 'stu1415', name: 'Student 1415', address: 'House 203, Others', latitude: 27.524377, longitude: 75.324791, route: 'Others', class: '9th B', busAssigned: false },
  { id: 'stu1416', name: 'Student 1416', address: 'House 278, Others', latitude: 27.51396, longitude: 75.316571, route: 'Others', class: '8th A', busAssigned: false },
  { id: 'stu1417', name: 'Student 1417', address: 'House 277, Others', latitude: 27.527444, longitude: 75.313233, route: 'Others', class: '10th B', busAssigned: false },
  { id: 'stu1418', name: 'Student 1418', address: 'House 156, Others', latitude: 27.516232, longitude: 75.3144, route: 'Others', class: '9th A', busAssigned: false },
  { id: 'stu1419', name: 'Student 1419', address: 'House 89, Others', latitude: 27.523196, longitude: 75.310661, route: 'Others', class: '8th B', busAssigned: false }
];

// School location (center of Sikar)
const SCHOOL_LOCATION = {
  latitude: 27.6094,
  longitude: 75.1394,
  name: "Modern Public School"
};

// Route colors
const ROUTE_COLORS = {
  'Gokulpura & Jaipur Road': '#ef4444', // red
  'Radhakisanpura': '#22c55e', // green
  'Near RTO': '#3b82f6', // blue
  'Dataramgarh & Dhod': '#f59e0b', // amber
  'Nawalgarh & Piparli': '#8b5cf6', // violet
  'Salasar & Fatehpur': '#ec4899', // pink
  'Subhash Chowk & Market': '#06b6d4', // cyan
  'Palwas & Police Line': '#84cc16', // lime
  'Others': '#6b7280' // gray
};

// Available routes
const ROUTES = [
  'All Routes',
  'Gokulpura & Jaipur Road',
  'Radhakisanpura',
  'Near RTO',
  'Dataramgarh & Dhod',
  'Nawalgarh & Piparli',
  'Salasar & Fatehpur',
  'Subhash Chowk & Market',
  'Palwas & Police Line',
  'Others'
];

export default function MapView() {
  const [selectedRoute, setSelectedRoute] = useState('All Routes');
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizationComplete, setOptimizationComplete] = useState(false);
  const [aiMetrics, setAiMetrics] = useState({
    efficiency: 87,
    routesOptimized: 12,
    fuelSaved: 23,
    timeReduced: 15
  });

  // Filter students based on selected route
  const filteredStudents = selectedRoute === 'All Routes' 
    ? STUDENT_DATA 
    : STUDENT_DATA.filter(student => student.route === selectedRoute);

  // Handle route optimization
  const handleOptimizeRoute = async () => {
    if (selectedRoute === 'All Routes') return;
    
    setIsOptimizing(true);
    setOptimizationComplete(false);
    
    // Simulate AI optimization process
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    setIsOptimizing(false);
    setOptimizationComplete(true);
    
    // Update AI metrics
    setAiMetrics(prev => ({
      efficiency: Math.min(95, prev.efficiency + Math.floor(Math.random() * 5) + 1),
      routesOptimized: prev.routesOptimized + 1,
      fuelSaved: prev.fuelSaved + Math.floor(Math.random() * 8) + 2,
      timeReduced: prev.timeReduced + Math.floor(Math.random() * 5) + 1
    }));
    
    // Hide completion message after 3 seconds
    setTimeout(() => setOptimizationComplete(false), 3000);
  };

  // Generate route path for selected route
  const generateRoutePath = (routeStudents: any[]) => {
    if (routeStudents.length === 0) return [];
    
    // Sort students by distance from school (farthest first for pickup order)
    const sortedStudents = [...routeStudents].sort((a, b) => {
      const distA = Math.sqrt(
        Math.pow(a.latitude - SCHOOL_LOCATION.latitude, 2) + 
        Math.pow(a.longitude - SCHOOL_LOCATION.longitude, 2)
      );
      const distB = Math.sqrt(
        Math.pow(b.latitude - SCHOOL_LOCATION.latitude, 2) + 
        Math.pow(b.longitude - SCHOOL_LOCATION.longitude, 2)
      );
      return distB - distA;
    });
    
    // Create path: School -> Farthest student -> ... -> Nearest student -> School
    return [
      SCHOOL_LOCATION,
      ...sortedStudents,
      SCHOOL_LOCATION
    ];
  };

  const routePath = selectedRoute !== 'All Routes' ? generateRoutePath(filteredStudents) : [];

  // Statistics
  const totalStudents = STUDENT_DATA.length;
  const assignedStudents = STUDENT_DATA.filter(s => s.busAssigned).length;
  const availableStudents = totalStudents - assignedStudents;
  const routeStudentCount = filteredStudents.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4"
      >
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
            <Map className="text-white" size={24} />
          </div>
          <div>
            <h2 className="text-3xl font-display font-bold text-gray-900">Interactive Map</h2>
            <p className="text-gray-600">View student locations and optimized routes</p>
          </div>
        </div>

        {/* Route Selector */}
        <div className="flex items-center space-x-4">
          <select
            value={selectedRoute}
            onChange={(e) => setSelectedRoute(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {ROUTES.map(route => (
              <option key={route} value={route}>{route}</option>
            ))}
          </select>
          
          {selectedRoute !== 'All Routes' && (
            <motion.button
              onClick={handleOptimizeRoute}
              disabled={isOptimizing}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                isOptimizing
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700'
              }`}
              whileHover={!isOptimizing ? { scale: 1.02 } : {}}
              whileTap={!isOptimizing ? { scale: 0.98 } : {}}
            >
              {isOptimizing ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Optimizing...</span>
                </>
              ) : (
                <>
                  <Zap size={16} />
                  <span>AI Optimize</span>
                </>
              )}
            </motion.button>
          )}
        </div>
      </motion.div>

      {/* Optimization Success Message */}
      {optimizationComplete && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="bg-green-50 border border-green-200 rounded-lg p-4"
        >
          <div className="flex items-center space-x-3">
            <CheckCircle className="text-green-600" size={20} />
            <span className="text-green-800 font-medium">
              ✔ Optimization complete for {selectedRoute}
            </span>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* AI Dashboard Panel */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-1 space-y-6"
        >
          {/* AI Status */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">AI Engine</h3>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-green-600 font-medium">Active</span>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Brain className="text-purple-600" size={20} />
                <div>
                  <p className="text-sm font-medium text-gray-900">Neural Network</p>
                  <p className="text-xs text-gray-600">Route Optimization</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Cpu className="text-blue-600" size={20} />
                <div>
                  <p className="text-sm font-medium text-gray-900">Processing</p>
                  <p className="text-xs text-gray-600">{totalStudents} Data Points</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Target className="text-green-600" size={20} />
                <div>
                  <p className="text-sm font-medium text-gray-900">Efficiency</p>
                  <p className="text-xs text-gray-600">{aiMetrics.efficiency}% Optimized</p>
                </div>
              </div>
            </div>
          </div>

          {/* AI Metrics */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Metrics</h3>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-gray-600">Route Efficiency</span>
                  <span className="text-sm font-medium text-gray-900">{aiMetrics.efficiency}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${aiMetrics.efficiency}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <Route className="text-blue-600 mx-auto mb-1" size={20} />
                  <p className="text-lg font-bold text-blue-900">{aiMetrics.routesOptimized}</p>
                  <p className="text-xs text-blue-700">Routes Optimized</p>
                </div>
                
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <TrendingUp className="text-green-600 mx-auto mb-1" size={20} />
                  <p className="text-lg font-bold text-green-900">{aiMetrics.fuelSaved}%</p>
                  <p className="text-xs text-green-700">Fuel Saved</p>
                </div>
              </div>
              
              <div className="text-center p-3 bg-purple-50 rounded-lg">
                <Clock className="text-purple-600 mx-auto mb-1" size={20} />
                <p className="text-lg font-bold text-purple-900">{aiMetrics.timeReduced} min</p>
                <p className="text-xs text-purple-700">Time Reduced</p>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Statistics</h3>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Total Students</span>
                <span className="font-medium text-gray-900">{totalStudents}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Assigned to Bus</span>
                <span className="font-medium text-green-600">{assignedStudents}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Available</span>
                <span className="font-medium text-blue-600">{availableStudents}</span>
              </div>
              
              {selectedRoute !== 'All Routes' && (
                <div className="flex justify-between items-center pt-2 border-t border-gray-200">
                  <span className="text-sm text-gray-600">Current Route</span>
                  <span className="font-medium text-purple-600">{routeStudentCount}</span>
                </div>
              )}
            </div>
          </div>

          {/* Map Legend */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Map Legend</h3>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <School className="text-red-600" size={16} />
                <span className="text-sm text-gray-700">School Location</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-700">Assigned Students</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                <span className="text-sm text-gray-700">Available Students</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                <span className="text-sm text-gray-700">Pending Geocoding</span>
              </div>
              
              {selectedRoute !== 'All Routes' && (
                <div className="flex items-center space-x-3 pt-2 border-t border-gray-200">
                  <div 
                    className="w-4 h-1 rounded"
                    style={{ backgroundColor: ROUTE_COLORS[selectedRoute as keyof typeof ROUTE_COLORS] }}
                  ></div>
                  <span className="text-sm text-gray-700">Route Path</span>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Map Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-3"
        >
          <div className="card p-0 overflow-hidden">
            <div className="relative w-full h-[600px] bg-gradient-to-br from-blue-50 to-green-50">
              {/* Simulated Map Background */}
              <div className="absolute inset-0 opacity-10">
                <svg width="100%" height="100%" className="text-gray-400">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>

              {/* Route Path */}
              {selectedRoute !== 'All Routes' && routePath.length > 1 && (
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  <path
                    d={routePath.map((point, index) => {
                      const x = ((point.longitude - 74.5) / (75.5 - 74.5)) * 100;
                      const y = ((28.2 - point.latitude) / (28.2 - 27.2)) * 100;
                      return `${index === 0 ? 'M' : 'L'} ${x}% ${y}%`;
                    }).join(' ')}
                    stroke={ROUTE_COLORS[selectedRoute as keyof typeof ROUTE_COLORS]}
                    strokeWidth="3"
                    fill="none"
                    strokeDasharray="5,5"
                    className="animate-pulse"
                  />
                </svg>
              )}

              {/* School Marker */}
              <div
                className="absolute transform -translate-x-1/2 -translate-y-1/2 z-20"
                style={{
                  left: `${((SCHOOL_LOCATION.longitude - 74.5) / (75.5 - 74.5)) * 100}%`,
                  top: `${((28.2 - SCHOOL_LOCATION.latitude) / (28.2 - 27.2)) * 100}%`
                }}
              >
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className="relative"
                >
                  <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center shadow-lg border-2 border-white">
                    <School className="text-white" size={16} />
                  </div>
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity">
                    {SCHOOL_LOCATION.name}
                  </div>
                </motion.div>
              </div>

              {/* Student Markers */}
              {filteredStudents.map((student) => {
                const x = ((student.longitude - 74.5) / (75.5 - 74.5)) * 100;
                const y = ((28.2 - student.latitude) / (28.2 - 27.2)) * 100;
                
                // Skip if coordinates are out of bounds
                if (x < 0 || x > 100 || y < 0 || y > 100) return null;

                return (
                  <div
                    key={student.id}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10"
                    style={{
                      left: `${x}%`,
                      top: `${y}%`
                    }}
                  >
                    <motion.div
                      whileHover={{ scale: 1.3 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setSelectedStudent(student)}
                      className="relative cursor-pointer"
                    >
                      <div 
                        className={`w-4 h-4 rounded-full shadow-md border-2 border-white ${
                          student.busAssigned ? 'bg-green-500' : 'bg-blue-500'
                        }`}
                        style={{
                          backgroundColor: selectedRoute !== 'All Routes' 
                            ? ROUTE_COLORS[student.route as keyof typeof ROUTE_COLORS]
                            : student.busAssigned ? '#22c55e' : '#3b82f6'
                        }}
                      ></div>
                      
                      {/* Student Info Tooltip */}
                      {selectedStudent?.id === student.id && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="absolute -top-32 left-1/2 transform -translate-x-1/2 bg-white rounded-lg shadow-xl border p-3 min-w-48 z-30"
                        >
                          <div className="space-y-2">
                            <div className="flex items-center space-x-2">
                              <Users size={14} className="text-blue-600" />
                              <span className="font-medium text-gray-900">{student.name}</span>
                            </div>
                            
                            <div className="flex items-center space-x-2">
                              <MapPin size={14} className="text-gray-500" />
                              <span className="text-sm text-gray-700">{student.address}</span>
                            </div>
                            
                            <div className="flex items-center space-x-2">
                              <Navigation size={14} className="text-gray-500" />
                              <span className="text-sm text-gray-700">
                                {student.latitude.toFixed(6)}, {student.longitude.toFixed(6)}
                              </span>
                            </div>
                            
                            <div className="flex items-center space-x-2">
                              <School size={14} className="text-gray-500" />
                              <span className="text-sm text-gray-700">Class: {student.class}</span>
                            </div>
                            
                            <div className="flex items-center space-x-2">
                              {student.busAssigned ? (
                                <>
                                  <Bus size={14} className="text-green-600" />
                                  <span className="text-sm text-green-700">Bus Assigned</span>
                                </>
                              ) : (
                                <>
                                  <AlertTriangle size={14} className="text-yellow-600" />
                                  <span className="text-sm text-yellow-700">Available</span>
                                </>
                              )}
                            </div>
                          </div>
                          
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedStudent(null);
                            }}
                            className="absolute -top-2 -right-2 w-6 h-6 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center text-gray-500 hover:text-gray-700"
                          >
                            ×
                          </button>
                        </motion.div>
                      )}
                    </motion.div>
                  </div>
                );
              })}

              {/* Map Info */}
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                <div className="text-sm text-gray-700">
                  <p className="font-medium">
                    {selectedRoute === 'All Routes' ? 'All Routes' : selectedRoute}
                  </p>
                  <p>Showing {filteredStudents.length} students</p>
                  {selectedRoute !== 'All Routes' && (
                    <p className="text-xs text-gray-600 mt-1">
                      Route color: <span 
                        className="inline-block w-3 h-3 rounded-full ml-1"
                        style={{ backgroundColor: ROUTE_COLORS[selectedRoute as keyof typeof ROUTE_COLORS] }}
                      ></span>
                    </p>
                  )}
                </div>
              </div>

              {/* Zoom Controls */}
              <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg overflow-hidden">
                <button className="block w-10 h-10 flex items-center justify-center hover:bg-gray-50 border-b border-gray-200">
                  <span className="text-lg font-bold text-gray-600">+</span>
                </button>
                <button className="block w-10 h-10 flex items-center justify-center hover:bg-gray-50">
                  <span className="text-lg font-bold text-gray-600">−</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
