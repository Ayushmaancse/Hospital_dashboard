import { useState } from "react";
import {
    FileText, Send, Phone, IndianRupee, CheckCircle2,
    MessageCircle, CreditCard
} from "lucide-react";
import { Button } from "../../components/ui";
import { BILLING_DATA } from "./billingData";
import { cn } from "../../lib/utils";

export function BillingView() {
    const [bills] = useState(BILLING_DATA);
    const [activeTab, setActiveTab] = useState<"transactions" | "whatsapp-pay" | "manual-send">("transactions");
    const [manualPhone, setManualPhone] = useState("");
    const [manualAmount, setManualAmount] = useState("");
    const [manualPatient, setManualPatient] = useState("");
    const [manualService, setManualService] = useState("");
    const [sentBills, setSentBills] = useState<string[]>([]);

    const sendPayLink = (billId: string) => {
        setSentBills(prev => [...prev, billId]);
    };

    const sendManualBill = () => {
        if (manualPhone && manualAmount && manualPatient) {
            alert(`Bill sent to ${manualPhone} for ${manualPatient} — Amount: ${manualAmount}`);
            setManualPhone("");
            setManualAmount("");
            setManualPatient("");
            setManualService("");
        }
    };

    return (
        <div className="space-y-5 text-left w-full">
            {/* Tabs */}
            <div className="flex gap-2 border-b border-black/10 pb-0">
                <button
                    onClick={() => setActiveTab("transactions")}
                    className={cn(
                        "px-5 py-2.5 text-sm font-bold transition-all border-b-2 -mb-px",
                        activeTab === "transactions" ? "border-red-600 text-red-700" : "border-transparent text-black/60 hover:text-black"
                    )}
                >
                    Transactions
                </button>
                <button
                    onClick={() => setActiveTab("whatsapp-pay")}
                    className={cn(
                        "px-5 py-2.5 text-sm font-bold transition-all border-b-2 -mb-px flex items-center gap-2",
                        activeTab === "whatsapp-pay" ? "border-red-600 text-red-700" : "border-transparent text-black/60 hover:text-black"
                    )}
                >
                    <MessageCircle className="w-4 h-4" /> WhatsApp Pay Links
                </button>
                <button
                    onClick={() => setActiveTab("manual-send")}
                    className={cn(
                        "px-5 py-2.5 text-sm font-bold transition-all border-b-2 -mb-px flex items-center gap-2",
                        activeTab === "manual-send" ? "border-red-600 text-red-700" : "border-transparent text-black/60 hover:text-black"
                    )}
                >
                    <Phone className="w-4 h-4" /> Manual Bill Send
                </button>
            </div>

            {/* ═══ Tab: Transactions ═══ */}
            {activeTab === "transactions" && (
                <div className="bg-white border border-black/10 rounded-xl overflow-hidden">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-black/[0.02] border-b border-black/5">
                            <tr>
                                <th className="px-5 py-3 text-xs font-bold text-black uppercase">Invoice</th>
                                <th className="px-5 py-3 text-xs font-bold text-black uppercase">Patient</th>
                                <th className="px-5 py-3 text-xs font-bold text-black uppercase">Service</th>
                                <th className="px-5 py-3 text-xs font-bold text-black uppercase">Amount</th>
                                <th className="px-5 py-3 text-xs font-bold text-black uppercase">Status</th>
                                <th className="px-5 py-3 text-xs font-bold text-black uppercase text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bills.map((bill) => (
                                <tr key={bill.id} className="border-b border-black/5 hover:bg-black/[0.01] transition-colors">
                                    <td className="px-5 py-3 font-semibold text-black">{bill.id}</td>
                                    <td className="px-5 py-3 text-black">{bill.patient}</td>
                                    <td className="px-5 py-3 text-black/80">{bill.service}</td>
                                    <td className="px-5 py-3 font-bold text-black">{bill.amount}</td>
                                    <td className="px-5 py-3">
                                        <span className={cn(
                                            "text-xs font-bold px-2 py-1 rounded-full",
                                            bill.status === "Paid" ? "bg-red-50 text-red-700" : "bg-black/5 text-black"
                                        )}>
                                            {bill.status}
                                        </span>
                                    </td>
                                    <td className="px-5 py-3 text-right">
                                        {bill.status === "Pending" ? (
                                            <div className="flex gap-2 justify-end">
                                                <Button size="sm" variant="outline"
                                                    className="text-xs border-black/10 text-black"
                                                    onClick={() => alert(`Invoice PDF for ${bill.patient}`)}>
                                                    <FileText className="w-3 h-3 mr-1" /> PDF
                                                </Button>
                                                {!sentBills.includes(bill.id) ? (
                                                    <Button size="sm"
                                                        className="text-xs bg-red-600 hover:bg-red-700 text-white"
                                                        onClick={() => sendPayLink(bill.id)}>
                                                        <Send className="w-3 h-3 mr-1" /> WhatsApp
                                                    </Button>
                                                ) : (
                                                    <span className="text-xs font-bold text-red-700 flex items-center gap-1">
                                                        <CheckCircle2 className="w-3.5 h-3.5" /> Sent
                                                    </span>
                                                )}
                                            </div>
                                        ) : (
                                            <span className="text-xs font-medium text-black/40">Settled</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* ═══ Tab: WhatsApp Pay Links ═══ */}
            {activeTab === "whatsapp-pay" && (
                <div className="space-y-4">
                    <p className="text-sm text-black/70">Send payment links directly to patient WhatsApp. Patient taps the link to pay via UPI, Card, or Net Banking.</p>

                    <div className="grid gap-3">
                        {bills.filter(b => b.status === "Pending").map(bill => (
                            <div key={bill.id} className="bg-white border border-black/10 rounded-xl p-4 flex items-center justify-between gap-4">
                                <div className="flex items-center gap-4 min-w-0">
                                    <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <IndianRupee className="w-5 h-5 text-red-700" />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="font-bold text-black text-sm">{bill.patient}</p>
                                        <p className="text-xs text-black/60">{bill.service} · {bill.id}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 flex-shrink-0">
                                    <span className="text-lg font-bold text-black">{bill.amount}</span>
                                    {!sentBills.includes(bill.id) ? (
                                        <Button size="sm" onClick={() => sendPayLink(bill.id)} className="bg-red-600 hover:bg-red-700 text-white">
                                            <Send className="w-3.5 h-3.5 mr-1.5" /> Send Pay Link
                                        </Button>
                                    ) : (
                                        <div className="bg-red-50 border border-red-200 rounded-lg px-3 py-1.5 text-xs font-bold text-red-700 flex items-center gap-1.5">
                                            <CheckCircle2 className="w-3.5 h-3.5" /> Link Sent via WhatsApp
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}

                        {bills.filter(b => b.status === "Pending").length === 0 && (
                            <div className="text-center py-12 bg-white border border-black/10 rounded-xl">
                                <CheckCircle2 className="w-10 h-10 mx-auto mb-3 text-red-300" />
                                <p className="font-medium text-black">All bills are paid!</p>
                            </div>
                        )}
                    </div>

                    {/* How it works */}
                    <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                        <CreditCard className="w-5 h-5 text-red-700 flex-shrink-0 mt-0.5" />
                        <div>
                            <p className="text-sm font-bold text-black">How WhatsApp Pay Works</p>
                            <p className="text-xs text-black/80 mt-0.5">
                                When you click "Send Pay Link", the patient receives a message on WhatsApp with the bill amount
                                and a secure payment link. They can pay via UPI, Debit/Credit Card, or Net Banking.
                                Once paid, the status updates automatically.
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* ═══ Tab: Manual Bill Send ═══ */}
            {activeTab === "manual-send" && (
                <div className="max-w-lg space-y-5">
                    <p className="text-sm text-black/70">
                        Manually enter a WhatsApp number and send a bill. Use this when the patient is not already in the system.
                    </p>

                    <div className="bg-white border border-black/10 rounded-xl p-6 space-y-4">
                        <div>
                            <label className="block text-sm font-semibold text-black mb-1.5">WhatsApp Number</label>
                            <input
                                type="tel"
                                value={manualPhone}
                                onChange={(e) => setManualPhone(e.target.value)}
                                placeholder="+91 98765 43210"
                                className="w-full px-4 py-2.5 border border-black/10 rounded-lg outline-none focus:ring-2 focus:ring-red-500 text-black"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-black mb-1.5">Patient Name</label>
                            <input
                                type="text"
                                value={manualPatient}
                                onChange={(e) => setManualPatient(e.target.value)}
                                placeholder="Enter patient name"
                                className="w-full px-4 py-2.5 border border-black/10 rounded-lg outline-none focus:ring-2 focus:ring-red-500 text-black"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-black mb-1.5">Service / Description</label>
                            <input
                                type="text"
                                value={manualService}
                                onChange={(e) => setManualService(e.target.value)}
                                placeholder="e.g. MRI Scan, Consultation, Blood Test"
                                className="w-full px-4 py-2.5 border border-black/10 rounded-lg outline-none focus:ring-2 focus:ring-red-500 text-black"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-black mb-1.5">Amount</label>
                            <div className="relative">
                                <IndianRupee className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-black/40" />
                                <input
                                    type="number"
                                    value={manualAmount}
                                    onChange={(e) => setManualAmount(e.target.value)}
                                    placeholder="e.g. 2500"
                                    className="w-full pl-9 pr-4 py-2.5 border border-black/10 rounded-lg outline-none focus:ring-2 focus:ring-red-500 text-black"
                                />
                            </div>
                        </div>

                        <div className="flex gap-3 pt-2">
                            <Button onClick={sendManualBill} className="flex-1 bg-red-600 hover:bg-red-700 text-white">
                                <Send className="w-4 h-4 mr-2" /> Send Bill via WhatsApp
                            </Button>
                            <Button variant="outline" onClick={() => { setManualPhone(""); setManualAmount(""); setManualPatient(""); setManualService(""); }}
                                className="border-black/10 text-black">
                                Clear
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
