import { useState, useEffect } from "react";
import { Sidebar } from "./components/layout/Sidebar";
import { Topbar } from "./components/layout/Topbar";
import { LoginPage } from "./pages/LoginPage";
import { useAuth, getDefaultTab } from "./context/AuthContext";

import { QueueView } from "./features/queue/QueueView";
import { MainDashboardView } from "./features/dashboard/MainDashboardView";
import { DoctorRegistrationView } from "./features/staff/DoctorRegistrationView";
import { NursesLogView } from "./features/staff/NursesLogView";
import { LabReportsView } from "./features/labs/LabReportsView";
import { PharmacyView } from "./features/pharmacy/PharmacyView";
import { WhatsAppDemoView } from "./features/simulator/WhatsAppDemoView";
import { LeadsCrmView } from "./features/marketing/LeadsCrmView";
import { BillingView } from "./features/billing/BillingView";
import { InsuranceView } from "./features/insurance/InsuranceView";

import { BedManagerView } from "./features/beds/BedManagerView";
import { IcuBoardView } from "./features/icu/IcuBoardView";
import { VoiceAIView } from "./features/voice/VoiceAIView";
import { AnalyticsView } from "./features/analytics/AnalyticsView";
import { MarketingView } from "./features/marketing/MarketingView";
import { PatientJourneyView } from "./features/journey/PatientJourneyView";
import { HealthCardView } from "./features/healthcard/HealthCardView";
import { AbhaCardView } from "./features/abha/AbhaCardView";

export default function App() {
  const { user, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");

  // Set default tab when user logs in
  useEffect(() => {
    if (user) {
      setActiveTab(getDefaultTab(user.role));
    }
  }, [user]);

  // Show login page if not authenticated
  if (!isAuthenticated || !user) {
    return <LoginPage />;
  }

  return (
    <div className="flex h-screen bg-white text-black font-sans overflow-hidden">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentRole={user.role}
      />

      <main className="flex-1 flex flex-col h-full overflow-hidden bg-white">
        <Topbar activeTab={activeTab} />

        {/* CONTENT SCROLL AREA */}
        <div className="flex-1 overflow-auto p-4 md:p-6 w-full">
          <div className="w-full space-y-6 animate-in fade-in duration-500">
            {/* 0. Main Command Center */}
            {activeTab === "overview" && <MainDashboardView />}

            {/* 1. Core Analytics */}
            {activeTab === "analytics" && <AnalyticsView initialTab="revenue" />}
            {activeTab === "staff" && <AnalyticsView initialTab="staff" />}
            {activeTab === "journey" && <PatientJourneyView />}
            {activeTab === "directory" && <DoctorRegistrationView />}
            {activeTab === "insurance" && <InsuranceView />}
            {activeTab === "healthcard" && <HealthCardView />}
            {activeTab === "abha" && <AbhaCardView />}

            {/* 2. Operational Workflows */}
            {activeTab === "queue" && <QueueView />}
            {activeTab === "beds" && <BedManagerView />}
            {activeTab === "icu" && <IcuBoardView />}
            {activeTab === "nurselog" && <NursesLogView />}
            {activeTab === "labs" && <LabReportsView initialTab="queue" />}
            {activeTab === "labs-queue" && <LabReportsView initialTab="queue" />}
            {activeTab === "labs-whatsapp" && <LabReportsView initialTab="whatsapp" />}
            {activeTab === "labs-manual" && <LabReportsView initialTab="manual" />}
            {activeTab === "labs-billing" && <LabReportsView initialTab="billing" />}
            {activeTab === "pharmacy" && <PharmacyView initialTab="whatsapp" />}
            {activeTab === "pharmacy-whatsapp" && <PharmacyView initialTab="whatsapp" />}
            {activeTab === "pharmacy-feed" && <PharmacyView initialTab="feed" />}
            {activeTab === "pharmacy-admitted" && <PharmacyView initialTab="admitted" />}
            {activeTab === "pharmacy-billing" && <PharmacyView initialTab="billing" />}
            {activeTab === "pharmacy-upload" && <PharmacyView initialTab="upload" />}
            {activeTab === "billing" && <BillingView />}
            {activeTab === "voice" && <VoiceAIView />}

            {/* 3. Marketing & Feedback */}
            {activeTab === "leads" && <LeadsCrmView />}
            {(activeTab === "marketing" || activeTab === "reviews") && <MarketingView />}
            {activeTab === "simulator" && <WhatsAppDemoView />}
          </div>
        </div>
      </main>
    </div>
  );
}
