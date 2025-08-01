// src/types/claim.ts

export interface DocumentExtractionOutput {
  doctorbillsInfo: {
    clinicInfo: {
      clinicName: string;
      confidenceScore: number;
    };
    consultationDate: {
      consultationDate: string;
      confidenceScore: number;
    };
    doctorInfo: {
      doctorName: string | null;
      confidenceScore: number;
    };
    patientInfo: {
      patientName: string;
      confidenceScore: number;
    };
    totalAmount: {
      totalAmount: number;
      confidenceScore: number;
    };
    treatment: {
      treatmentName: string;
      toothNumbers: number;
      confidenceScore: number;
    }[];
  };
  documentType: string;
  summary: string;
}

export interface Claim {
  id: string;
  claimRequestNo: string;
  policyNo: string;
  claimType: string;
  dependentName: string;
  submissionDate: string;
  claimSource: string;
  screeningStatus: 'Pending' | 'Approved' | 'Rejected' | 'Under Review';
  amountClaimed: number;
  mainMemberName: string;
  documentUrls?: string[];
}

// export interface Agent {
//   id: string;
//   name: string;
//   description: string;
//   status: 'Pending' | 'Running' | 'Completed';
//   startTime?: string;
//   endTime?: string;
//   progress: number;
//   document_extraction_output?: DocumentExtractionOutput[];
//   outputData?: any;  // Add outputData which will be specific to each agent
//   screeningOutput?: any; // Add screeningOutput for the Screening Agent
// }

export interface Agent {
  id: string;
  name: string;
  description: string;
  status: string;
  progress: number;
  output?: any[];
}

export interface AgentWorkflow {
  claimId: string;
  agents: Agent[];
  currentStep: number;
  isRunning: boolean;
  startTime?: string;
  endTime?: string;
}