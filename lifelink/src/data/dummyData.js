export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];

export const DUMMY_DONORS = [
  { id: 1, name: 'Arjun Sharma', bloodGroup: 'O+', phone: '9876543210', email: 'arjun@example.com', location: { city: 'Hyderabad', lat: 17.385, lng: 78.4867 }, distance: 1.2, available: true, lastDonation: '2024-10-15', donations: 8, rating: 4.9 },
  { id: 2, name: 'Priya Reddy', bloodGroup: 'A+', phone: '9876543211', email: 'priya@example.com', location: { city: 'Hyderabad', lat: 17.392, lng: 78.472 }, distance: 2.3, available: true, lastDonation: '2024-09-20', donations: 5, rating: 4.7 },
  { id: 3, name: 'Mohammed Ali', bloodGroup: 'B+', phone: '9876543212', email: 'ali@example.com', location: { city: 'Hyderabad', lat: 17.378, lng: 78.491 }, distance: 3.1, available: false, lastDonation: '2024-11-01', donations: 12, rating: 4.8 },
  { id: 4, name: 'Sunita Patel', bloodGroup: 'AB+', phone: '9876543213', email: 'sunita@example.com', location: { city: 'Hyderabad', lat: 17.40, lng: 78.480 }, distance: 4.5, available: true, lastDonation: '2024-08-10', donations: 3, rating: 4.6 },
  { id: 5, name: 'Ravi Kumar', bloodGroup: 'O-', phone: '9876543214', email: 'ravi@example.com', location: { city: 'Hyderabad', lat: 17.368, lng: 78.465 }, distance: 5.2, available: true, lastDonation: '2024-07-22', donations: 15, rating: 5.0 },
  { id: 6, name: 'Deepa Nair', bloodGroup: 'A-', phone: '9876543215', email: 'deepa@example.com', location: { city: 'Hyderabad', lat: 17.412, lng: 78.455 }, distance: 6.8, available: false, lastDonation: '2024-12-01', donations: 2, rating: 4.5 },
  { id: 7, name: 'Vikram Singh', bloodGroup: 'B-', phone: '9876543216', email: 'vikram@example.com', location: { city: 'Hyderabad', lat: 17.396, lng: 78.50 }, distance: 7.4, available: true, lastDonation: '2024-06-15', donations: 20, rating: 4.9 },
  { id: 8, name: 'Ananya Das', bloodGroup: 'AB-', phone: '9876543217', email: 'ananya@example.com', location: { city: 'Hyderabad', lat: 17.375, lng: 78.501 }, distance: 8.1, available: true, lastDonation: '2024-05-30', donations: 6, rating: 4.7 },
];

export const DUMMY_REQUESTS = [
  { id: 1, recipientName: 'Kavya Menon', bloodGroup: 'O+', units: 2, hospital: 'Apollo Hospitals, Jubilee Hills', urgency: 'HIGH', status: 'pending', city: 'Hyderabad', timestamp: new Date(Date.now() - 1800000).toISOString() },
  { id: 2, recipientName: 'Suresh Babu', bloodGroup: 'A+', units: 1, hospital: 'KIMS Hospital, Secunderabad', urgency: 'EMERGENCY', status: 'accepted', city: 'Hyderabad', timestamp: new Date(Date.now() - 3600000).toISOString() },
  { id: 3, recipientName: 'Lalitha Rao', bloodGroup: 'B+', units: 3, hospital: 'Yashoda Hospital, Somajiguda', urgency: 'MEDIUM', status: 'pending', city: 'Hyderabad', timestamp: new Date(Date.now() - 7200000).toISOString() },
  { id: 4, recipientName: 'Tarun Reddy', bloodGroup: 'AB-', units: 1, hospital: 'Care Hospitals, Banjara Hills', urgency: 'LOW', status: 'fulfilled', city: 'Hyderabad', timestamp: new Date(Date.now() - 86400000).toISOString() },
];

export const DONOR_HISTORY = [
  { id: 1, date: '2024-10-15', hospital: 'Apollo Hospitals', bloodGroup: 'O+', units: 1, recipient: 'Anonymous', certificate: true },
  { id: 2, date: '2024-07-10', hospital: 'NIMS, Hyderabad', bloodGroup: 'O+', units: 1, recipient: 'Anonymous', certificate: true },
  { id: 3, date: '2024-03-22', hospital: 'Osmania Hospital', bloodGroup: 'O+', units: 1, recipient: 'Anonymous', certificate: false },
];

export const TESTIMONIALS = [
  { id: 1, name: 'Dr. Preethi Varma', role: 'Haematologist, Apollo Hospitals', text: 'LifeLink has transformed emergency blood procurement. We reduced our critical blood shortage response time from 4 hours to under 30 minutes. It\'s a life-saving platform.', initials: 'PV', avatarClass: 'avatar-red' },
  { id: 2, name: 'Rohit Shetty', role: 'Blood Donor – 12 donations', text: 'I was notified instantly when a patient near me needed O+ blood. I donated within the hour. The app is seamless and the satisfaction of saving a life is priceless.', initials: 'RS', avatarClass: 'avatar-blue' },
  { id: 3, name: 'Meera Krishnan', role: 'Patient\'s Family Member', text: 'My brother needed emergency blood post-surgery. Within 20 minutes, we had 3 donors responding. LifeLink literally gave my brother a second chance at life.', initials: 'MK', avatarClass: 'avatar-purple' },
];

export const STATS = [
  { value: '12,480', label: 'Active Donors', suffix: '' },
  { value: '4,921', label: 'Lives Saved', suffix: '+' },
  { value: '98.3', label: 'Match Success Rate', suffix: '%' },
  { value: '18', label: 'Avg Response Time (min)', suffix: '' },
];

export const ADMIN_ANALYTICS = {
  daily: [
    { day: 'Mon', requests: 24, matches: 22 },
    { day: 'Tue', requests: 31, matches: 28 },
    { day: 'Wed', requests: 18, matches: 16 },
    { day: 'Thu', requests: 42, matches: 39 },
    { day: 'Fri', requests: 55, matches: 51 },
    { day: 'Sat', requests: 38, matches: 35 },
    { day: 'Sun', requests: 27, matches: 25 },
  ],
  bloodGroupDist: [
    { group: 'O+', count: 3200 },
    { group: 'A+', count: 2800 },
    { group: 'B+', count: 2100 },
    { group: 'AB+', count: 1500 },
    { group: 'O-', count: 980 },
    { group: 'A-', count: 840 },
    { group: 'B-', count: 620 },
    { group: 'AB-', count: 440 },
  ],
};

export const DUMMY_USERS = [
  { id: 1, name: 'Arjun Sharma', role: 'Donor', bloodGroup: 'O+', city: 'Hyderabad', status: 'active', joined: '2024-01-10' },
  { id: 2, name: 'Kavya Menon', role: 'Recipient', bloodGroup: 'O+', city: 'Hyderabad', status: 'active', joined: '2024-02-14' },
  { id: 3, name: 'Priya Reddy', role: 'Donor', bloodGroup: 'A+', city: 'Hyderabad', status: 'active', joined: '2024-03-01' },
  { id: 4, name: 'Suresh Babu', role: 'Recipient', bloodGroup: 'A+', city: 'Hyderabad', status: 'inactive', joined: '2024-03-20' },
  { id: 5, name: 'Mohammed Ali', role: 'Donor', bloodGroup: 'B+', city: 'Hyderabad', status: 'active', joined: '2024-04-05' },
  { id: 6, name: 'Sunita Patel', role: 'Donor', bloodGroup: 'AB+', city: 'Hyderabad', status: 'active', joined: '2024-05-12' },
];

export const COMPATIBLE_GROUPS = {
  'O+': ['O+', 'O-'],
  'O-': ['O-'],
  'A+': ['A+', 'A-', 'O+', 'O-'],
  'A-': ['A-', 'O-'],
  'B+': ['B+', 'B-', 'O+', 'O-'],
  'B-': ['B-', 'O-'],
  'AB+': ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'],
  'AB-': ['A-', 'B-', 'O-', 'AB-'],
};
