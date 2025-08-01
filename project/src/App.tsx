import { useState } from 'react';
import { ClaimsDashboard } from './components/ClaimsDashboard';
import { PDFViewerModal } from './components/PDFViewerModal';
import { AgentWorkflowTracker } from './components/AgentWorkflowTracker';
import { AgentOutputSection } from './components/AgentOutputSection';
import { Claim} from './types/claim';
import { workflowAgents } from './utils/config';
import { SocketProvider } from './hooks/SocketProvider'

function App() {
  const [selectedClaim, setSelectedClaim] = useState<Claim | null>(null);
  const [showPDFViewer, setShowPDFViewer] = useState(false);
  const [pdfUrls, setPdfUrls] = useState<string[]>([]);
  // const [workflowAgents, setWorkflowAgents] = useState<Agent[]>([
  //   {
  //     id: '1',
  //     name: 'Document Extraction Agent',
  //     description: 'Extracting and parsing claim documents',
  //     status: 'Pending',
  //     progress: 0,
  //   },
  //   {
  //     id: '2',
  //     name: 'Screening Agent',
  //     description: 'Performing initial claim validation',
  //     status: 'Pending',
  //     progress: 0,
  //   },
  //   {
  //     id: '3',
  //     name: 'Vetting Agent',
  //     description: 'Final medical review and approval',
  //     status: 'Pending',
  //     progress: 0,
  //   },
  //   {
  //     id: '4',
  //     name: 'AS400 Integration Agent',
  //     description: 'System integration and processing',
  //     status: 'Pending',
  //     progress: 0,
  //   },
  //   {
  //     id: '5',
  //     name: 'User Notification Agent',
  //     description: 'Sending notifications to stakeholders',
  //     status: 'Pending',
  //     progress: 0,
  //   },
  // ]);

  // Function to handle the "Run Agent Flow" action
  // const handleRunAgentFlow = (claim: Claim) => {
  //   setSelectedClaim(claim);
  //   setWorkflowAgents(prev => prev.map(agent => ({
  //     ...agent,
  //     status: 'Pending', // Reset status for all agents before running
  //     progress: 0,
  //   })));
  //   // startWorkflow();
  // };

  const handleRunAgentFlow = (claim: Claim) => {
    setSelectedClaim(claim);
  }

  const handleViewPDFs = (claim: Claim) => {
    setSelectedClaim(claim);
    setPdfUrls(claim.documentUrls || []);
    setShowPDFViewer(true);
  };

  const handleClosePDFViewer = () => {
    setShowPDFViewer(false);
    setSelectedClaim(null);
    setPdfUrls([]);
  };

  return (
    <SocketProvider>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto p-4">
          <AgentWorkflowTracker
            agents={workflowAgents}
            claims={selectedClaim ? [selectedClaim] : []} 
          />
        </div>

        <ClaimsDashboard
          onViewPDFs={handleViewPDFs}
          handleRunAgentFlow={handleRunAgentFlow}
        />

        <div className="max-w-7xl mx-auto p-4">
          <AgentOutputSection
            agents={workflowAgents}
            selectedClaim={selectedClaim?.claimRequestNo || null}
          />
        </div>

        {showPDFViewer && selectedClaim && (
          <PDFViewerModal
            claim={selectedClaim}
            pdfUrls={pdfUrls}
            onClose={handleClosePDFViewer}
          />
        )}
      </div>
    </SocketProvider>
  );
}

export default App;
