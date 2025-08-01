import React, { useEffect, useState } from 'react';
import MappingChecks from '../../utils/MappingChecks';

interface ScreeningAgentProps {
  claimNumber: string;
  outputData: any;
}

export const ScreeningAgent: React.FC<ScreeningAgentProps> = ({ claimNumber, outputData }) => {
  const [screeningOutput, setScreeningOutput] = useState<any>(null); // Store fetched data
 
  useEffect(() => {
    outputData && setScreeningOutput(outputData);
  }, [claimNumber])

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h3 className="font-medium text-xl text-gray-900 mb-4">Screening Agent Output - Claim #{claimNumber}</h3>

      {screeningOutput && <MappingChecks outputData={screeningOutput} />}
    </div>
  );
};
