import React, { useState, useEffect } from 'react';
import DataTable from '../../utils/DataTable';

interface DocumentExtractionAgentProps {
  claimNumber: string;
  outputData: any;
}

const DocumentExtractionAgent: React.FC<DocumentExtractionAgentProps> = ({ claimNumber, outputData }) => {
  console.log("claim1111", claimNumber, outputData);
  const [documentExtractionData, setDocumentExtractionData] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    outputData && setDocumentExtractionData(outputData);
  }, [claimNumber])

  // const formatConfidence = (score?: number) => {
  //   if (typeof score === 'number') {
  //     if (score >= 0.9) return <span className="text-green-600 font-medium">{score.toFixed(2)}</span>;
  //     if (score >= 0.6) return <span className="text-yellow-600 font-medium">{score.toFixed(2)}</span>;
  //     return <span className="text-red-600 font-medium">{score.toFixed(2)}</span>;
  //   }
  //   return <span className="text-gray-500">N/A</span>;
  // };

  if (loading) return <p>Loading document extraction data...</p>;
  if (error) return <p>{error}</p>;
  if (!documentExtractionData) return <p>No document extraction data available.</p>;

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h3 className="font-medium text-xl text-gray-900 mb-4">
        Document Extraction Agent Output - Claim #{claimNumber}
      </h3>


      {documentExtractionData.map((doc, docIdx) => (
        <div
          key={docIdx}
          className="bg-gray-50 p-4 rounded mb-6 shadow-sm border"
        >
          <h4 className="text-lg font-bold text-blue-800 mb-2">
            {doc?.documentType}
          </h4>

          {doc?.summary && (
            <p className="text-sm italic mb-4">{doc?.summary}</p>
          )}

          {/* Loop over keys */}
          {Object.entries(doc).map(([key, value]) => {
            if (
              [
                "summary",
                "documentType",
              ].includes(key) || value == null
            ) {
              return null;
            }

            // Only send objects or arrays to DataTable
            if (typeof value === "object") {
              return (
                <DataTable
                  key={key}
                  title={key}
                  data={value}
                />
              );
            }

            return null; // ignore primitive fields
          })}
        </div>
      ))}

    </div>
  );
};

export default DocumentExtractionAgent;
