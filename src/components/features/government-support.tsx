import { DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Landmark, Sprout, HandCoins, Tractor, Building2, GanttChartSquare } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import LoanRequestForm from './loan-request-form';
import EquipmentRentHub from './equipment-rent-hub';
import LocalOrganizationsList from './local-organizations-list';
import TrackingPage from './tracking-page';

export default function GovernmentSupport() {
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
      <div className="flex-1 overflow-y-auto">
        <Tabs defaultValue="loan" className="p-6 h-full">
            <TabsList className="grid w-full grid-cols-4 bg-primary/10">
                <TabsTrigger value="loan"><HandCoins className="w-4 h-4 mr-2" /> Request Loan</TabsTrigger>
                <TabsTrigger value="rent"><Tractor className="w-4 h-4 mr-2" /> Rent Equipment</TabsTrigger>
                <TabsTrigger value="orgs"><Building2 className="w-4 h-4 mr-2" /> Organizations</TabsTrigger>
                <TabsTrigger value="track"><GanttChartSquare className="w-4 h-4 mr-2" /> Track Status</TabsTrigger>
            </TabsList>
            <TabsContent value="loan" className="mt-6">
              <LoanRequestForm />
            </TabsContent>
            <TabsContent value="rent" className="mt-6">
              <EquipmentRentHub />
            </TabsContent>
            <TabsContent value="orgs" className="mt-6">
                <LocalOrganizationsList />
            </TabsContent>
            <TabsContent value="track" className="mt-6">
                <TrackingPage />
            </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
