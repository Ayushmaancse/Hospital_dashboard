import React from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "./ui";

interface MetricCardProps {
    title: string;
    value: string | number;
    icon: React.ReactNode;
    trend: string;
}

export function MetricCard({ title, value, icon, trend }: MetricCardProps) {
    return (
        <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
                <div className="flex justify-between items-start">
                    <div>
                        <p className="text-sm font-medium text-slate-500 mb-1 text-left">{title}</p>
                        <h3 className="text-3xl font-bold text-slate-800 text-left">{value}</h3>
                    </div>
                    <div className="p-2 bg-slate-50 rounded-lg">
                        {icon}
                    </div>
                </div>
                <div className="mt-4 flex items-center text-xs">
                    {trend.startsWith('+') ? (
                        <span className="text-amber-500 font-medium flex items-center"><AlertCircle className="w-3 h-3 mr-1" />{trend}</span>
                    ) : trend.startsWith('-') || trend.startsWith('On') ? (
                        <span className="text-emerald-500 font-medium flex items-center"><CheckCircle2 className="w-3 h-3 mr-1" />{trend}</span>
                    ) : (
                        <span className="text-slate-500">{trend}</span>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
