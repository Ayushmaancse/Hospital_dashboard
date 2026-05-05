import { Megaphone, Star, MessageSquare } from "lucide-react";
import { Card, CardContent, Button, Badge } from "../../components/ui";

const CAMPAIGNS = [
    { id: 1, name: "Diabetes Care Package Upsell", status: "Active", sent: 1205, converted: 184, rev: "₹4.6L" },
    { id: 2, name: "Post-Discharge Google Review", status: "Active", sent: 340, converted: 89, rev: "-" },
    { id: 3, name: "Cardiology Annual Checkup", status: "Draft", sent: 0, converted: 0, rev: "₹0" },
];

export function MarketingView() {
    return (
        <div className="w-full space-y-6 text-left">
            <div className="mb-6">
                <h2 className="text-xl font-bold text-slate-800 flex items-center">
                    <Megaphone className="w-5 h-5 mr-2 text-blue-600" />
                    Patient CRM & Automated Marketing
                </h2>
                <p className="text-slate-500 text-sm">Manage WhatsApp upsell campaigns and automated Google Review requests.</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl shadow-sm text-left overflow-hidden">
                <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center">
                    <h3 className="font-semibold text-slate-800">Active Automations</h3>
                    <Button size="sm">Create Campaign</Button>
                </div>
                <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-500 font-medium">
                        <tr>
                            <th className="px-6 py-3">Campaign Name</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3">Msgs Sent</th>
                            <th className="px-6 py-3">Converted (Actions)</th>
                            <th className="px-6 py-3">Generated Revenue</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {CAMPAIGNS.map(camp => (
                            <tr key={camp.id} className="hover:bg-slate-50">
                                <td className="px-6 py-4 font-medium text-slate-800">{camp.name}</td>
                                <td className="px-6 py-4">
                                    <Badge variant={camp.status === 'Active' ? 'success' : 'secondary'}>{camp.status}</Badge>
                                </td>
                                <td className="px-6 py-4 text-slate-600">{camp.sent}</td>
                                <td className="px-6 py-4 text-slate-600">{camp.converted}</td>
                                <td className="px-6 py-4 font-semibold text-emerald-600">{camp.rev}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <Card>
                    <CardContent className="p-6 flex flex-col justify-center items-center text-center">
                        <Star className="w-10 h-10 text-amber-400 mb-3" />
                        <h3 className="text-lg font-bold">Auto Google Reviews</h3>
                        <p className="text-sm text-slate-500 mb-4 mt-1">Send a customized non-public feedback link to unhappy patients, and Google Review links to 5-star patients.</p>
                        <Button variant="outline" className="w-full text-xs">Manage Routing</Button>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-6 flex flex-col justify-center items-center text-center">
                        <MessageSquare className="w-10 h-10 text-blue-500 mb-3" />
                        <h3 className="text-lg font-bold">Follow-Up Bot</h3>
                        <p className="text-sm text-slate-500 mb-4 mt-1">7-day post-discharge vital check over WhatsApp to track recovery and reduce emergency readmissions.</p>
                        <Button variant="outline" className="w-full text-xs">Edit Messages</Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
