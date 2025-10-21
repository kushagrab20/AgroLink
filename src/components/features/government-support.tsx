
"use client";

import { DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Landmark, HandCoins, Tractor, Building2, GanttChartSquare } from 'lucide-react';
import SupportCard from './support-card';
import LoanRequestForm from './loan-request-form';
import EquipmentRentHub from './equipment-rent-hub';
import LocalOrganizationsList from './local-organizations-list';
import TrackingPage from './tracking-page';
import { useLanguage } from '@/context/language-context';

export default function GovernmentSupport() {
    const { t } = useLanguage();

    const supportFeatures = [
        {
            title: t.governmentHelp.applyLoanTitle,
            description: t.governmentHelp.applyLoanDescription,
            icon: <HandCoins className="w-12 h-12" />,
            content: <LoanRequestForm />,
        },
        {
            title: t.governmentHelp.rentToolsTitle,
            description: t.governmentHelp.rentToolsDescription,
            icon: <Tractor className="w-12 h-12" />,
            content: <EquipmentRentHub />,
        },
        {
            title: t.governmentHelp.findOfficesTitle,
            description: t.governmentHelp.findOfficesDescription,
            icon: <Building2 className="w-12 h-12" />,
            content: <LocalOrganizationsList />,
        },
        {
            title: t.governmentHelp.checkStatusTitle,
            description: t.governmentHelp.checkStatusDescription,
            icon: <GanttChartSquare className="w-12 h-12" />,
            content: <TrackingPage />,
        },
    ];

  return (
    <div className="max-h-[85vh] h-full flex flex-col">
      <DialogHeader className="p-6 border-b border-white/10 sticky top-0 bg-background/80 backdrop-blur-lg z-20">
        <div className="flex items-center gap-4">
          <Landmark className="w-8 h-8 text-accent" />
          <div>
            <DialogTitle className="text-2xl font-headline text-accent">{t.governmentHelp.dialogTitle}</DialogTitle>
            <DialogDescription>{t.governmentHelp.dialogDescription}</DialogDescription>
          </div>
        </div>
      </DialogHeader>
      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {supportFeatures.map((feature, index) => (
                <SupportCard
                    key={index}
                    title={feature.title}
                    description={feature.description}
                    icon={feature.icon}
                >
                    {feature.content}
                </SupportCard>
            ))}
        </div>
      </div>
    </div>
  );
}

    