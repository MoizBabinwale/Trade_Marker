export const users = [
  { id: 'u1', name: 'Arjun Mehta', email: 'admin@tmdesk.demo', password: 'Admin@123', role: 'ADMIN', title: 'Principal Consultant' },
  { id: 'u2', name: 'Rohan Kapoor', email: 'staff@tmdesk.demo', password: 'Staff@123', role: 'STAFF', title: 'Trademark Associate' },
  { id: 'u3', name: 'Neha Sharma', email: 'client@tmdesk.demo', password: 'Client@123', role: 'CLIENT', title: 'Founder, GreenLeaf Organics' },
]

export const clients = [
  { id: 'CL-1042', name: 'Neha Sharma', business: 'GreenLeaf Organics', email: 'neha@greenleaf.in', mobile: '+91 98765 43120', applications: 4, active: 3, payment: '₹18,500', status: 'Active', state: 'Maharashtra' },
  { id: 'CL-1041', name: 'Arjun Malhotra', business: 'ABC Foods Pvt Ltd', email: 'arjun@abcfoods.in', mobile: '+91 98201 22418', applications: 7, active: 5, payment: '₹42,000', status: 'Active', state: 'Delhi' },
  { id: 'CL-1040', name: 'Priya Nair', business: 'Shree Agro Industries', email: 'priya@shreeagro.in', mobile: '+91 98470 88210', applications: 3, active: 2, payment: '₹0', status: 'Active', state: 'Kerala' },
  { id: 'CL-1039', name: 'Vikram Desai', business: 'Bharat Textiles', email: 'vikram@bharattextiles.in', mobile: '+91 99876 12045', applications: 6, active: 4, payment: '₹12,800', status: 'Review', state: 'Gujarat' },
  { id: 'CL-1038', name: 'Kavita Rao', business: 'Maharashtra Foods', email: 'kavita@mhfoods.in', mobile: '+91 99204 51323', applications: 2, active: 1, payment: '₹8,200', status: 'Active', state: 'Maharashtra' },
  { id: 'CL-1037', name: 'Sameer Iyer', business: 'Northstar Labs', email: 'sameer@northstarlabs.in', mobile: '+91 98198 77123', applications: 5, active: 5, payment: '₹24,600', status: 'Active', state: 'Karnataka' },
  { id: 'CL-1036', name: 'Meera Joshi', business: 'Cedar & Co.', email: 'meera@cedarco.in', mobile: '+91 98921 64521', applications: 1, active: 1, payment: '₹0', status: 'Active', state: 'Maharashtra' },
]

export const applications = [
  { id: 'TM-2026-000124', trademark: 'GREENLEAF', applicant: 'GreenLeaf Organics', class: '03', date: '18 Aug 2026', status: 'Examination', next: 'Respond by 14 Sep', staff: 'Rohan Kapoor', updated: '2h ago', clientId: 'CL-1042' },
  { id: 'TM-2026-000123', trademark: 'NOURISH BOWL', applicant: 'ABC Foods Pvt Ltd', class: '29, 30', date: '16 Aug 2026', status: 'Filed', next: 'Await acknowledgement', staff: 'Rohan Kapoor', updated: '5h ago', clientId: 'CL-1041' },
  { id: 'TM-2026-000122', trademark: 'SUTRA', applicant: 'Bharat Textiles', class: '24', date: '12 Aug 2026', status: 'Objected', next: 'Reply due 09 Sep', staff: 'Arjun Mehta', updated: '1d ago', clientId: 'CL-1039' },
  { id: 'TM-2026-000121', trademark: 'CLOUDMINT', applicant: 'Northstar Labs', class: '42', date: '09 Aug 2026', status: 'Hearing', next: 'Hearing 02 Sep', staff: 'Rohan Kapoor', updated: '1d ago', clientId: 'CL-1037' },
  { id: 'TM-2026-000120', trademark: 'KONKAN GOLD', applicant: 'Shree Agro Industries', class: '31', date: '05 Aug 2026', status: 'Registered', next: 'Download certificate', staff: 'Arjun Mehta', updated: '2d ago', clientId: 'CL-1040' },
  { id: 'TM-2026-000119', trademark: 'MORNING DEW', applicant: 'Maharashtra Foods', class: '30', date: '28 Jul 2026', status: 'Advertised', next: 'Monitor opposition', staff: 'Rohan Kapoor', updated: '3d ago', clientId: 'CL-1038' },
  { id: 'TM-2026-000118', trademark: 'ARK & FORM', applicant: 'Cedar & Co.', class: '20', date: '21 Jul 2026', status: 'Pending', next: 'Formalities check', staff: 'Rohan Kapoor', updated: '4d ago', clientId: 'CL-1036' },
  { id: 'TM-2026-000117', trademark: 'FINSTACK', applicant: 'Sameer Iyer', class: '36', date: '18 Jul 2026', status: 'Filed', next: 'Await acknowledgement', staff: 'Arjun Mehta', updated: '5d ago', clientId: 'CL-1037' },
]

export const hearings = [
  { id: 'H-208', application: 'TM-2026-000121', trademark: 'CLOUDMINT', applicant: 'Northstar Labs', date: '02 Sep 2026', time: '11:30 AM', mode: 'Online', status: 'Upcoming', staff: 'Rohan Kapoor' },
  { id: 'H-207', application: 'TM-2026-000122', trademark: 'SUTRA', applicant: 'Bharat Textiles', date: '08 Sep 2026', time: '03:00 PM', mode: 'Physical', status: 'Upcoming', staff: 'Arjun Mehta' },
  { id: 'H-206', application: 'TM-2026-000114', trademark: 'AARAMBH', applicant: 'ABC Foods Pvt Ltd', date: '19 Aug 2026', time: '10:00 AM', mode: 'Online', status: 'Completed', staff: 'Rohan Kapoor' },
]

export const documents = [
  { id: 'DOC-445', name: 'Examination Report.pdf', type: 'Examination Report', application: 'TM-2026-000124', size: '1.8 MB', date: '18 Aug 2026', owner: 'TMDesk' },
  { id: 'DOC-444', name: 'GreenLeaf Logo.svg', type: 'Logo', application: 'TM-2026-000124', size: '248 KB', date: '18 Aug 2026', owner: 'Neha Sharma' },
  { id: 'DOC-443', name: 'PAN Card - GreenLeaf.pdf', type: 'Identity', application: 'TM-2026-000124', size: '640 KB', date: '17 Aug 2026', owner: 'Neha Sharma' },
  { id: 'DOC-442', name: 'Power of Attorney.pdf', type: 'POA', application: 'TM-2026-000123', size: '920 KB', date: '16 Aug 2026', owner: 'ABC Foods Pvt Ltd' },
  { id: 'DOC-441', name: 'Reply to Examination.pdf', type: 'Reply', application: 'TM-2026-000122', size: '2.4 MB', date: '15 Aug 2026', owner: 'TMDesk' },
]

export const invoices = [
  { id: 'INV-2026-089', client: 'GreenLeaf Organics', application: 'TM-2026-000124', service: 'Trademark filing - Class 03', professional: 8500, government: 4500, gst: 2340, total: 15340, status: 'Pending', due: '05 Sep 2026' },
  { id: 'INV-2026-088', client: 'ABC Foods Pvt Ltd', application: 'TM-2026-000123', service: 'Trademark filing - Classes 29, 30', professional: 14000, government: 9000, gst: 4140, total: 27140, status: 'Paid', due: '02 Sep 2026' },
  { id: 'INV-2026-087', client: 'Bharat Textiles', application: 'TM-2026-000122', service: 'Examination reply', professional: 6500, government: 0, gst: 1170, total: 7670, status: 'Overdue', due: '18 Aug 2026' },
  { id: 'INV-2026-086', client: 'Northstar Labs', application: 'TM-2026-000121', service: 'Hearing preparation', professional: 9000, government: 0, gst: 1620, total: 10620, status: 'Partially Paid', due: '12 Sep 2026' },
]

export const notifications = [
  { id: 1, title: 'Examination report received', body: 'GREENLEAF needs a response before 14 Sep 2026.', time: '2 hours ago', unread: true, tone: 'amber' },
  { id: 2, title: 'Hearing scheduled', body: 'CLOUDMINT hearing is scheduled for 02 Sep 2026.', time: 'Yesterday', unread: true, tone: 'blue' },
  { id: 3, title: 'Payment pending', body: 'Invoice INV-2026-089 is due in 13 days.', time: 'Yesterday', unread: false, tone: 'rose' },
  { id: 4, title: 'Application filed', body: 'NOURISH BOWL has been successfully filed.', time: '2 days ago', unread: false, tone: 'green' },
]

export const proceedings = [
  { date: '18 Aug 2026', title: 'Examination Report', description: 'Examination report issued. Response required for the cited objection.', authority: 'Trade Marks Registry, Mumbai', action: 'Reply due 14 Sep 2026', document: 'Examination Report.pdf' },
  { date: '28 Jul 2026', title: 'Formalities Check', description: 'Application accepted after preliminary document verification.', authority: 'Trade Marks Registry', action: 'Await examination', document: null },
  { date: '18 Jul 2026', title: 'Application Filed', description: 'Application submitted online and filing acknowledgement generated.', authority: 'TMDesk filing desk', action: 'Monitor status', document: 'Filing Acknowledgement.pdf' },
]

export const publications = [
  { name: 'Trade Marks Journal No. 2241', date: '14 Aug 2026', category: 'Journal', year: '2026' },
  { name: 'Trade Marks Journal No. 2240', date: '07 Aug 2026', category: 'Journal', year: '2026' },
  { name: 'Hearing Notice Bulletin - August', date: '01 Aug 2026', category: 'Notices', year: '2026' },
  { name: 'Trade Marks Journal No. 2239', date: '31 Jul 2026', category: 'Journal', year: '2026' },
]

export const tasks = [
  { id: 'TASK-44', title: 'Draft reply to examination report', application: 'TM-2026-000124', client: 'GreenLeaf Organics', assignee: 'Rohan Kapoor', priority: 'Urgent', due: '14 Sep 2026', status: 'In Progress' },
  { id: 'TASK-43', title: 'Prepare hearing brief', application: 'TM-2026-000121', client: 'Northstar Labs', assignee: 'Rohan Kapoor', priority: 'High', due: '28 Aug 2026', status: 'Todo' },
  { id: 'TASK-42', title: 'Request signed POA', application: 'TM-2026-000118', client: 'Cedar & Co.', assignee: 'Arjun Mehta', priority: 'Medium', due: '26 Aug 2026', status: 'Todo' },
  { id: 'TASK-41', title: 'Download registration certificate', application: 'TM-2026-000120', client: 'Shree Agro Industries', assignee: 'Rohan Kapoor', priority: 'Low', due: '30 Aug 2026', status: 'Completed' },
]

export const statusCounts = [
  { name: 'Filed', value: 7 }, { name: 'Examination', value: 5 }, { name: 'Registered', value: 4 }, { name: 'Objected', value: 3 }, { name: 'Pending', value: 3 }, { name: 'Hearing', value: 2 }, { name: 'Advertised', value: 1 },
]
export const trend = [{ month: 'Mar', applications: 12, revenue: 148000 }, { month: 'Apr', applications: 18, revenue: 196000 }, { month: 'May', applications: 15, revenue: 178000 }, { month: 'Jun', applications: 24, revenue: 252000 }, { month: 'Jul', applications: 21, revenue: 228000 }, { month: 'Aug', applications: 29, revenue: 314000 }]

export const classes = ['01 - Chemicals', '03 - Cosmetics & cleaning', '05 - Pharmaceuticals', '09 - Scientific apparatus', '16 - Paper & printed matter', '18 - Leather & bags', '25 - Clothing & footwear', '29 - Meat, fish & dairy', '30 - Staple foods', '31 - Agricultural products', '35 - Advertising & business', '36 - Financial services', '41 - Education & entertainment', '42 - Technology & software', '43 - Food & drink services']
