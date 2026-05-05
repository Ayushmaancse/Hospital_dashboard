import { useState, useRef, useEffect } from "react";
import { Smartphone, Mic, Camera, Paperclip, CheckCheck, Syringe, Building2, ShieldCheck } from "lucide-react";
import { Button } from "../../components/ui";

type Message = { id: number; sender: "bot" | "user"; text: string; time: string; type?: "text" | "buttons" | "audio", options?: string[] };

const NURSE_SCENARIO: Message[] = [
    { id: 1, sender: "user", text: "[QR Scan: Bed GW-101]", time: "10:13 AM", type: "text" },
    { id: 2, sender: "bot", text: "HospiFlow eMAR System\nBed GW-101 verified.\nPatient: *Ramesh Tiwari*\n\nScheduled medications for this time:", time: "10:14 AM", type: "buttons", options: ["Paracetamol 500mg IV", "Ceftriaxone 1g Inj.", "Log Custom Med", "Cancel"] },
];

const PATIENT_SCENARIO: Message[] = [
    { id: 1, sender: "bot", text: "Welcome to *City Hospital* WhatsApp Desk!\nI am your AI Assistant.\n\nHow can I help you today?", time: "09:00 AM", type: "buttons", options: ["Send Doctor Prescription", "Get My Lab Reports", "Book Appointment"] },
];



export function WhatsAppDemoView() {
    const [activeScenario, setActiveScenario] = useState<"nurse" | "patient" | "pharmacy">("nurse");
    const [messages, setMessages] = useState<Message[]>(NURSE_SCENARIO);
    const chatRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (chatRef.current) {
            chatRef.current.scrollTop = chatRef.current.scrollHeight;
        }
    }, [messages]);

    const switchScenario = (type: "nurse" | "patient") => {
        setActiveScenario(type);
        setMessages(type === "nurse" ? NURSE_SCENARIO : PATIENT_SCENARIO);
    };

    const simulateNurseReply = (choice: string) => {
        const newMsg: Message = { id: Date.now(), sender: "user", text: choice, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), type: "text" };
        setMessages(prev => [...prev, newMsg]);

        setTimeout(() => {
            const response: Message = { id: Date.now() + 1, sender: "bot", text: `[Action Logged Successfully]\nMedication: ${choice}\nPatient: Ramesh Tiwari\nDigital Sign: +91 9876543210\n\n_Updated safely in Hospital eMAR._`, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), type: "text" };
            setMessages(prev => [...prev, response]);
        }, 1000);
    };

    const simulatePatientReply = (choice: string) => {
        let newMsg: Message = { id: Date.now(), sender: "user", text: choice, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), type: "text" };

        // Simulate image upload
        if (choice === "Send Doctor Prescription") {
            newMsg.text = "[Image Sent] Prescription.jpg";
        }

        setMessages(prev => [...prev, newMsg]);

        setTimeout(() => {
            let botResponse = "";
            if (choice === "Book Appointment") botResponse = "Please type your main symptom, or send a Voice Note describing your issue in Hindi or English so I can properly route you.";
            else if (choice === "Get My Lab Reports") botResponse = "Your CT Scan Report is Ready!\n\nI have fetched your diagnostic report securely.\n[Download PDF: Brain_MRI_Sneha.pdf]";
            else if (choice === "Send Doctor Prescription") botResponse = "Prescription Received!\nI have forwarded this instantly to our Smart Pharmacy Board.\n\nWe will alert you on WhatsApp the moment your medicines are packed and ready for pickup. No waiting in line!";

            const response: Message = { id: Date.now() + 1, sender: "bot", text: botResponse, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), type: "text" };
            setMessages(prev => [...prev, response]);
        }, 1200);
    };

    return (
        <div className="w-full flex flex-col lg:flex-row gap-8 items-center lg:items-start justify-center pb-12">

            {/* Control Panel */}
            <div className="w-full lg:w-1/3 space-y-6 text-left order-2 lg:order-1 pt-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800 tracking-tight flex items-center">
                        <Smartphone className="w-6 h-6 mr-2 text-[#075E54]" />
                        WhatsApp Simulator
                    </h2>
                    <p className="text-slate-500 text-sm mt-2 leading-relaxed">
                        Use this interactive simulator during pitches to demonstrate exactly what the end-user experiences on their mobile device.
                    </p>
                </div>

                <div className="space-y-3 bg-white p-4 rounded-xl shadow-sm border border-slate-200">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-3">Load Demo Scenarios</label>
                    <Button
                        className={`w-full justify-start ${activeScenario === "nurse" ? "bg-[#075E54] hover:bg-[#128C7E] text-white" : "bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100"}`}
                        onClick={() => switchScenario("nurse")}
                    >
                        <Syringe className="w-4 h-4 mr-2" /> Nurse eMAR Flow (Bed QR Scan)
                    </Button>
                    <Button
                        className={`w-full justify-start ${activeScenario === "patient" ? "bg-[#075E54] hover:bg-[#128C7E] text-white" : "bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100"}`}
                        onClick={() => switchScenario("patient")}
                    >
                        <Building2 className="w-4 h-4 mr-2" /> Patient Booking & Helpdesk
                    </Button>
                </div>
            </div>

            {/* Phone Mockup */}
            <div className="w-[320px] sm:w-[350px] flex-shrink-0 bg-slate-900 rounded-[2.5rem] shadow-2xl relative border-[6px] border-slate-800 h-[650px] flex flex-col order-1 lg:order-2 overflow-hidden mx-auto">

                {/* Hardware Notch */}
                <div className="absolute top-0 inset-x-0 h-6 flex justify-center z-50">
                    <div className="w-32 h-6 bg-slate-800 rounded-b-2xl"></div>
                </div>

                {/* WhatsApp Header */}
                <div className="bg-[#075E54] text-white px-4 pt-10 pb-3 flex items-center space-x-3 z-40 shadow-md flex-shrink-0">
                    <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center">
                        <Smartphone className="w-5 h-5 text-[#075E54]" />
                    </div>
                    <div>
                        <h3 className="font-bold text-[15px] leading-tight text-white mb-0">HospiFlow Assistant</h3>
                        <p className="text-[11px] text-white/80 flex items-center mt-0.5"><ShieldCheck className="w-3 h-3 mr-1" /> Official Business Account</p>
                    </div>
                </div>

                {/* Chat Canvas Base */}
                <div className="flex-1 bg-[#E5DDD5] relative overflow-hidden flex flex-col">
                    {/* Subtle repeated background to fake WhatsApp doodle bg */}
                    <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>

                    <div ref={chatRef} className="flex-1 overflow-y-auto p-4 space-y-3 z-10 scroll-smooth">
                        <div className="flex justify-center mb-4 mt-2">
                            <span className="bg-[#E1F3FB] text-[#4A5568] text-[11px] px-3 py-1 rounded-lg shadow-sm font-medium">Hello!</span>
                        </div>

                        {messages.map((msg) => (
                            <div key={msg.id} className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}>
                                <div className={`max-w-[85%] rounded-lg p-2.5 text-[14px] shadow-sm relative ${msg.sender === "user" ? "bg-[#DCF8C6] text-black rounded-tr-none" : "bg-white text-black rounded-tl-none border border-slate-100"}`}>
                                    <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>

                                    {/* WhatsApp Buttons rendering */}
                                    {msg.type === "buttons" && msg.options && (
                                        <div className="mt-3 space-y-1 border-t border-slate-100 pt-2">
                                            {msg.options.map(opt => (
                                                <button
                                                    key={opt}
                                                    onClick={() => activeScenario === "nurse" ? simulateNurseReply(opt) : simulatePatientReply(opt)}
                                                    className="w-full bg-[#F5F6F6] hover:bg-[#E4E6EB] text-[#00A884] font-semibold py-2 rounded text-[13px] transition-colors border border-slate-200"
                                                >
                                                    {opt}
                                                </button>
                                            ))}
                                        </div>
                                    )}

                                    <div className="text-[10px] text-gray-500 font-medium text-right mt-1.5 flex justify-end items-center space-x-1">
                                        <span>{msg.time}</span>
                                        {msg.sender === "user" && <CheckCheck className="w-3 h-3 ml-1 text-[#53bdeb]" />}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Chat Input */}
                <div className="bg-[#F0F0F0] p-2 flex items-center space-x-2 z-40 pb-6 flex-shrink-0">
                    <div className="flex-1 bg-white rounded-full flex items-center px-4 py-2.5 space-x-3 shadow-sm">
                        <Paperclip className="w-5 h-5 text-gray-400 cursor-not-allowed" />
                        <input type="text" placeholder="Type a message..." className="flex-1 bg-transparent outline-none text-[15px] placeholder-slate-400" disabled />
                        <Camera className="w-5 h-5 text-gray-400 cursor-not-allowed" />
                    </div>
                    <div className="w-11 h-11 bg-[#00A884] hover:bg-[#128C7E] cursor-not-allowed rounded-full flex items-center justify-center text-white flex-shrink-0 transition-colors shadow-sm">
                        <Mic className="w-5 h-5" />
                    </div>
                </div>
            </div>
        </div>
    );
}
