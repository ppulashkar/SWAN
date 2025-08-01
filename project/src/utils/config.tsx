import { Agent } from "../types/claim";

export const workflowAgents :Agent[] = [
  {
    id: '1',
    name: 'Document Extraction Agent',
    description: 'Extracting and parsing claim documents',
    status: 'Pending',
    progress: 0,
    
  },
  {
    id: '2',
    name: 'Screening Agent',
    description: 'Performing initial claim validation',
    status: 'Pending',
    progress: 0,
  },
  {
    id: '3',
    name: 'Vetting Agent',
    description: 'Final medical review and approval',
    status: 'Pending',
    progress: 0,
  },
  {
    id: '4',
    name: 'AS400 Integration Agent',
    description: 'System integration and processing',
    status: 'Pending',
    progress: 0,
  },
  {
    id: '5',
    name: 'User Notification Agent',
    description: 'Sending notifications to stakeholders',
    status: 'Pending',
    progress: 0,
  },
];

export const statusGroups: {
  keys: string[];
  config: {
    bgColor: string;
    bgLightColor: string;
    textColor: string;
    textDeepColor: string;
    borderColor: string;
    statusText?: string;
    statusDot: string;
    useActualStatusText?: boolean;
  };
}[] = [
    {
      keys: ['started'],
      config: {
        bgColor: 'bg-orange-500',
        bgLightColor : 'bg-orange-100',
        textColor: 'text-white',
        textDeepColor: 'text-orange-800',
        borderColor: 'border-orange-500',
        statusText: 'ACTIVE',
        statusDot: 'bg-orange-400',
        useActualStatusText: false,
      },
    },
    {
      keys: ['completed', 'vetting successful', 'screening successful', 'partially approved', 'pass'],
      config: {
        bgColor: 'bg-green-500',
        bgLightColor: 'bg-green-100',
        textColor: 'text-white',
        textDeepColor: 'text-green-800',
        borderColor: 'border-green-500',
        statusText: 'SUCCESSFUL',
        statusDot: 'bg-green-400',
        useActualStatusText: true,
      },
    },
    {
      keys: ['vetting failed', 'screening failed', 'failed', 'fail'],
      config: {
        bgColor: 'bg-red-600',
        bgLightColor: 'bg-red-100',
        textColor: 'text-white',
        textDeepColor: 'text-red-800',
        borderColor: 'border-red-600',
        statusText: 'FAILED',
        statusDot: 'bg-red-500',
        useActualStatusText: true,
      },
    },
    {
      keys: ['human intervention', 'human verification', 'manual review'],
      config: {
        bgColor: 'bg-yellow-500',
        bgLightColor: 'bg-yellow-100',
        textColor: 'text-white',
        textDeepColor: 'text-yellow-800',
        borderColor: 'border-yellow-500',
        statusText: 'HUMAN INTERVENTION',
        statusDot: 'bg-yellow-400',
        useActualStatusText: true,
      },
    },
    {
      keys: ['*', 'not applicable'], // 👈 default fallback
      config: {
        bgColor: 'bg-gray-400',
        bgLightColor: 'bg-gray-100',
        textColor: 'text-white',
        textDeepColor: 'text-gray-800',
        borderColor: 'border-gray-400',
        statusDot: 'bg-gray-300',
        statusText: 'PENDING',
        useActualStatusText: true,
      },
    },
  ];

export const getStatusConfig = (socketAgent: any, agent: any) => {
  let status = (socketAgent?.code || agent?.status)?.toLowerCase();

  if (["screening agent", "vetting agent"].includes(socketAgent?.agent?.toLowerCase())) {
    const finalDecision = socketAgent?.agent_output?.final_decision;
    if (finalDecision) {
      status = finalDecision.toLowerCase();
    }
  }

  // Find matching group, or fallback to '*'
  const group =
    statusGroups.find(g => g.keys.includes(status)) ||
    statusGroups.find(g => g.keys.includes('*'));

  const config = group!.config;

  return {
    ...config,
    statusText: config.useActualStatusText
      ? status.toUpperCase()
      : config.statusText || status.toUpperCase(),
  };
};

export const statusColors = (status : string) => {
  console.log("status", status);
  const group =
    statusGroups.find(g => g.keys.includes(status?.toLowerCase())) ||
    statusGroups.find(g => g.keys.includes('*'));

  const config = group!.config;

  return {
    ...config,
    statusText: config.useActualStatusText
      ? status.toUpperCase()
      : config.statusText || status.toUpperCase(),
  };
}

export const formatKeyToLabel = (key: string): string => {
  return key
    .replace(/_/g, ' ')
    .replace(/\w\S*/g, (word) => word.charAt(0).toUpperCase() + word.slice(1));
};

export function splitAndCapitalize(str: string): string {
  const words = str.match(/([A-Z]+(?=[A-Z][a-z])|[A-Z]?[a-z]+)/g) || [];
  return words
    .map(
      word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    )
    .join(' ');
}

