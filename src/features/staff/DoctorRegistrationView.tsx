import { useState } from "react";
import { UserPlus, Stethoscope, Briefcase, Mail, Phone, Edit, Trash2 } from "lucide-react";
import { Card, CardContent, Button, Badge } from "../../components/ui";

const INITIAL_STAFF = [
    { id: "D-1", name: "Dr. Sarah Jenkins", dept: "Cardiology", role: "Sr. Consultant", phone: "+91 9876543210", email: "s.jenkins@hospiflow.com", status: "Active" },
    { id: "D-2", name: "Dr. Ramesh Tiwari", dept: "Orthopaedics", role: "Surgeon", phone: "+91 9876543211", email: "r.tiwari@hospiflow.com", status: "Active" },
    { id: "D-3", name: "Dr. Sneha Gupta", dept: "Pediatrics", role: "Consultant", phone: "+91 9876543212", email: "s.gupta@hospiflow.com", status: "On Leave" },
    { id: "D-4", name: "Dr. Amit Kumar", dept: "General Medicine", role: "Resident", phone: "+91 9876543213", email: "a.kumar@hospiflow.com", status: "Active" },
];

export function DoctorRegistrationView() {
    const [showForm, setShowForm] = useState(false);

    return (
        <div className="w-full space-y-6 text-left">
            <div className="flex justify-between items-end mb-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Staff & Doctor Registry</h2>
                    <p className="text-slate-500 text-sm mt-1">Manage hospital departments, doctor onboarding, and scheduling roles.</p>
                </div>
                <Button onClick={() => setShowForm(!showForm)}>
                    <UserPlus className="w-4 h-4 mr-2" />
                    {showForm ? "Cancel Registration" : "Register New Doctor"}
                </Button>
            </div>

            {showForm && (
                <Card className="bg-slate-50 border-slate-200 shadow-inner mb-8 animate-in slide-in-from-top-4 duration-300">
                    <CardContent className="p-6">
                        <h3 className="font-bold text-slate-800 mb-4 flex items-center">
                            <Stethoscope className="w-5 h-5 mr-2 text-blue-600" />
                            New Practitioner Profile
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Full Name</label>
                                <input type="text" placeholder="e.g. Dr. A. P. Singh" className="w-full bg-white border border-slate-200 rounded p-2 text-sm focus:ring-blue-500 outline-none" />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Department / Specialty</label>
                                <select className="w-full bg-white border border-slate-200 rounded p-2 text-sm focus:ring-blue-500 outline-none">
                                    <option>General Medicine</option>
                                    <option>Cardiology</option>
                                    <option>Orthopaedics</option>
                                    <option>Pediatrics</option>
                                    <option>Psychology</option>
                                    <option>Neurology</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Email ID</label>
                                <input type="email" placeholder="doctor@hospital.com" className="w-full bg-white border border-slate-200 rounded p-2 text-sm focus:ring-blue-500 outline-none" />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Phone Number</label>
                                <input type="tel" placeholder="+91 XXX XXX XXXX" className="w-full bg-white border border-slate-200 rounded p-2 text-sm focus:ring-blue-500 outline-none" />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Consulting Room / Cabin</label>
                                <input type="text" placeholder="e.g. Room 102" className="w-full bg-white border border-slate-200 rounded p-2 text-sm focus:ring-blue-500 outline-none" />
                            </div>
                        </div>
                        <div className="flex justify-end space-x-2 mt-4 pt-4 border-t border-slate-200">
                            <Button variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
                            <Button>Send Portal Invite</Button>
                        </div>
                    </CardContent>
                </Card>
            )}

            <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
                <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center">
                    <h3 className="font-bold text-slate-800">Hospital Directory</h3>
                    <input
                        type="text"
                        placeholder="Search by name or department..."
                        className="text-sm bg-slate-50 border border-slate-200 rounded-full px-4 py-1.5 outline-none w-64 focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 text-slate-500 font-medium">
                            <tr>
                                <th className="px-6 py-3">Practitioner</th>
                                <th className="px-6 py-3">Department</th>
                                <th className="px-6 py-3">Contact</th>
                                <th className="px-6 py-3">Status</th>
                                <th className="px-6 py-3 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {INITIAL_STAFF.map(doc => (
                                <tr key={doc.id} className="hover:bg-slate-50/80">
                                    <td className="px-6 py-4">
                                        <p className="font-bold text-slate-800">{doc.name}</p>
                                        <p className="text-xs text-slate-500 flex items-center mt-1"><Briefcase className="w-3 h-3 mr-1" /> {doc.role}</p>
                                    </td>
                                    <td className="px-6 py-4 font-medium text-blue-600">{doc.dept}</td>
                                    <td className="px-6 py-4">
                                        <p className="text-xs text-slate-700 flex items-center"><Phone className="w-3 h-3 mr-1" /> {doc.phone}</p>
                                        <p className="text-xs text-slate-500 flex items-center mt-1"><Mail className="w-3 h-3 mr-1" /> {doc.email}</p>
                                    </td>
                                    <td className="px-6 py-4">
                                        <Badge variant={doc.status === "Active" ? "success" : "warning"}>{doc.status}</Badge>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-blue-600">
                                            <Edit className="w-4 h-4" />
                                        </Button>
                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-red-600">
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
