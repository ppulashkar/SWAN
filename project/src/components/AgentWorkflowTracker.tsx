import React from 'react';
import { FileText, Shield, CheckCircle, Database, Loader2, ArrowRight } from 'lucide-react';
import { Claim, Agent } from '../types/claim';
import { useSocket } from "../hooks/SocketProvider";
import { getStatusConfig } from '../utils/config';

interface AgentWorkflowTrackerProps {
  agents: Agent[];
  claims: Claim[];
}

export const AgentWorkflowTracker: React.FC<AgentWorkflowTrackerProps> = ({
  agents,
  claims,
}) => {
  const { socketData } = useSocket();
  console.log("socketData", socketData);

  const getAgentIcon = (agentName: string) => {
    switch (agentName) {
      case 'Document Extraction Agent':
        return FileText;
      case 'Screening Agent':
        return Shield;
      case 'Vetting Agent':
        return CheckCircle;
      case 'AS400 Integration Agent':
        return Database;
      default:
        return FileText;
    }
  };

  const renderAgentCard = (agent: Agent, socketAgent: any) => {
    const Icon = getAgentIcon(agent?.name);
    const config = getStatusConfig(socketAgent, agent)

    return (
      <div key={agent.id} className="flex-shrink-0">
        <div className={`relative rounded-lg p-3 min-w-[160px] max-w-[240px] transition-all ${config.bgColor} ${config.borderColor} border-2`}>
          <div className="flex items-center justify-center mb-2">
            {socketAgent?.code?.toLowerCase() === 'started' ? (
              <Loader2 className="w-6 h-6 text-white animate-spin" />
            ) : (
              <Icon className={`w-6 h-6 ${config.textColor}`} />
            )}
          </div>
          <h3 className={`font-medium text-sm text-center mb-1 ${config.textColor}`}>{socketAgent?.agent || agent?.name}</h3>
          <p className={`text-xs text-center mb-2 ${config.textColor} opacity-90 leading-tight`}>
            {socketAgent?.message || agent?.description}
          </p>
          <div className="flex items-center justify-center">
            <div className="flex items-center space-x-1">
              <div className={`w-2 h-2 rounded-full ${config.statusDot}`} />
              <span className={`text-xs font-medium ${config.textColor}`}>{config.statusText}</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Agent in Action </h2>
        <p className="text-sm text-gray-600">Processing claim {claims?.length > 0 && `: #${claims[0]?.claimRequestNo}`} </p>
      </div>

      <div className="flex items-center justify-center space-x-1 overflow-x-auto pb-2">
        {agents?.map((agent, index) => {
          const socketAgent = socketData.find(obj => obj?.agent === agent.name);
          const statusColor = socketAgent?.code?.toLowerCase() === 'completed'
            ? 'text-green-500'
            : socketAgent?.code?.toLowerCase() === 'started'
              ? 'text-orange-500'
              : 'text-gray-400';
          return (
            <React.Fragment key={agent.id}>
              {renderAgentCard(agent, socketAgent)}
              {index < agents.length - 1 && (
                <div className="flex-shrink-0 flex items-center">
                  <ArrowRight className={`w-4 h-4 transition-colors ${statusColor}`} />
                </div>
              )}
            </React.Fragment>
          )
        })}
      </div>
    </div>
  );
};
