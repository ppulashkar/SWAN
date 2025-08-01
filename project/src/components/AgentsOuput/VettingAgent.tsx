import React, { useEffect, useState } from 'react';
import MappingChecks from '../../utils/MappingChecks';

interface VettingAgentProps {
  claimNumber: string;
  outputData: any; 
}

export const VettingAgent: React.FC<VettingAgentProps> = ({ claimNumber, outputData }) => {
  console.log("vetting", outputData);
  const [vettingData, setVettingData] = useState<any>(outputData);

  useEffect(() => {
    outputData && setVettingData(outputData);
  }, [claimNumber]);

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h3 className="font-medium text-xl text-gray-900 mb-4">Vetting Agent Output - Claim #{claimNumber}</h3>
      
      {vettingData && <MappingChecks outputData={vettingData}/>}
    </div>
  );
};
