import React, {useState, useEffect} from 'react';
import { FileText, Shield, CheckCircle, Database } from 'lucide-react';
import { Agent } from '../types/claim';
import { ScreeningAgent } from './AgentsOuput/ScreeningAgent';
import { VettingAgent } from './AgentsOuput/VettingAgent';
import DocumentExtractionAgent from './AgentsOuput/DocumentExtractionAgent';
import { useSocket } from '../hooks/SocketProvider';
import CollapseCard from '../utils/CollapseCard';
import { getStatusConfig } from '../utils/config';

interface AgentOutputSectionProps {
  agents: Agent[];
  selectedClaim: string | null;
}

export const AgentOutputSection: React.FC<AgentOutputSectionProps> = ({
  agents,
  selectedClaim,
}) => {
  const { socketData } = useSocket();
  console.log("socketData", socketData);
  const [defaultExpanded, setDefaultExpanded] = useState(false);

  useEffect(()=> {
    setDefaultExpanded(false);
  }, [selectedClaim])

  const getAgentIcon = (agentName: string) => {
    switch (agentName) {
      case 'Document Extraction Agent': return FileText;
      case 'Screening Agent': return Shield;
      case 'Vetting Agent': return CheckCircle;
      case 'AS400 Integration Agent': return Database;
      default: return FileText;
    }
  };

  const getAgentOutputFallback = (agent: Agent) => {
    switch (agent.name) {
      case 'Document Extraction Agent': return { details: ['Document extraction and parsing completed.'] };
      case 'Screening Agent': return { details: ['Initial validation and screening completed.'] };
      case 'Vetting Agent': return { details: ['Medical review and approval assessment completed.'] };
      case 'AS400 Integration Agent': return { details: ['System integration and payment processing completed.'] };
      default: return { details: ['Processing completed.'] };
    }
  };

  if (!selectedClaim || agents.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-2">Agent Output</h2>
        <p className="text-gray-500 text-center py-8">
          Select a claim and run the agent flow to see detailed output from each processing stage
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Agent Output</h2>
        <p className="text-sm text-gray-600">
          Detailed results from each agent in the processing workflow
        </p>
      </div>

      <div className="space-y-3">
        {agents.map((agent) => {
          console.log("agent", agent);
          const Icon = getAgentIcon(agent.name);
          const socketAgent = socketData.find(obj => obj?.agent === agent.name);
          const status = getStatusConfig(socketAgent, agent);
          const outputData = socketAgent?.agent_output;

          const content = () => {
            if (!outputData) {
              return (
                <ul className="space-y-1">
                  {getAgentOutputFallback(agent).details.map((detail, index) => (
                    <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
              );
            }

            if (agent.name === 'Document Extraction Agent') {
              return <DocumentExtractionAgent claimNumber={selectedClaim ?? ''} outputData={outputData} />;
            }
            if (agent.name === 'Screening Agent') {
              return <ScreeningAgent claimNumber={selectedClaim ?? ''} outputData={outputData} />;
            }
            if (agent.name === 'Vetting Agent') {
              return <VettingAgent claimNumber={selectedClaim ?? ''} outputData={outputData} />;
            }

            // return (
            //   <ul className="space-y-1">
            //     {getAgentOutputFallback(agent).details.map((detail, index) => (
            //       <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
            //         <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
            //         {detail}
            //       </li>
            //     ))}
            //   </ul>
            // );
          };

          // if(!outputData) return null;
          return (
            <CollapseCard
              key={agent.id}
              title={agent.name}
              icon={<Icon className="w-5 h-5 text-gray-600" />}
              status={status}
              isLoading={socketAgent?.code?.toLowerCase() !== 'completed'}
              // defaultExpanded={!!outputData}
              defaultExpanded={defaultExpanded}
            >
              <h4 className="font-medium text-gray-900 mb-2">Detailed Output:</h4>
              {content()}
            </CollapseCard>

          );
        })}
      </div>
    </div>
  );
};

