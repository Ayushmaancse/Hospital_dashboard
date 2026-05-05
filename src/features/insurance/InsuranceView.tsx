import { ShieldCheck } from "lucide-react";
import { Card, Button, Badge } from "../../components/ui";
import { INSURANCE_DATA } from "./insuranceData";

export function InsuranceView() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {/* Upload Section */}
            <Card className="col-span-1 shadow-sm md:col-span-1 border-dashed border-2 border-slate-200 bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer flex flex-col items-center justify-center p-8 text-center">
                <ShieldCheck className="w-12 h-12 text-blue-400 mb-4" />
                <h3 className="text-sm font-semibold text-slate-800 mb-1">Upload New ID Card</h3>
                <p className="text-xs text-slate-500 max-w-[200px]">Drag & drop a patient's insurance card image here or click to browse.</p>
                <Button className="mt-4" size="sm" variant="secondary">Browse Files</Button>
            </Card>

            {/* Verification List */}
            <div className="col-span-1 md:col-span-2 bg-white border border-slate-200 rounded-xl shadow-sm">
                <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center">
                    <h2 className="text-lg font-semibold text-slate-800">Verification Status</h2>
                </div>
                <div className="p-0">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50/80 text-slate-500 font-medium">
                            <tr>
                                <th className="px-6 py-3">Patient</th>
                                <th className="px-6 py-3">Provider</th>
                                <th className="px-6 py-3">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {INSURANCE_DATA.map((ins) => (
                                <tr key={ins.id} className="hover:bg-slate-50/80">
                                    <td className="px-6 py-4 font-medium text-slate-900">{ins.patient}</td>
                                    <td className="px-6 py-4 text-slate-600">{ins.provider}</td>
                                    <td className="px-6 py-4">
                                        <Badge variant={
                                            ins.status === 'Verified' ? 'success' :
                                                ins.status === 'Pending' ? 'warning' : 'destructive'
                                        }>
                                            {ins.status}
                                        </Badge>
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
