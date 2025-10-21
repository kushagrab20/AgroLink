import { DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Landmark, HandCoins, Tractor, Building2, GanttChartSquare } from 'lucide-react';
import SupportCard from './support-card';
import LoanRequestForm from './loan-request-form';
import EquipmentRentHub from './equipment-rent-hub';
import LocalOrganizationsList from './local-organizations-list';
import TrackingPage from './tracking-page';

export default function GovernmentSupport() {
    const supportFeatures = [
        {
            title: "Request Loan",
            description: "Apply for government-subsidized agricultural loans.",
            icon: <HandCoins className="w-12 h-12" />,
            content: <LoanRequestForm />,
        },
        {
            title: "Rent Equipment",
            description: "Access subsidized tractors, drones, and harvesters.",
            icon: <Tractor className="w-12 h-12" />,
            content: <EquipmentRentHub />,
        },
        {
            title: "Local Organizations",
            description: "Find approved centers for loans and equipment.",
            icon: <Building2 className="w-12 h-12" />,
            content: <LocalOrganizationsList />,
        },
        {
            title: "Track Application",
            description: "Check the status of your loan and rental requests.",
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
            <DialogTitle className="text-2xl font-headline text-accent">Government Support Center</DialogTitle>
            <DialogDescription>Access loans, rent subsidized equipment, and find local support organizations.</DialogDescription>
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
