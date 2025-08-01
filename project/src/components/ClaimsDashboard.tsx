import React, { useState, useEffect } from 'react';
import { Claim } from '../types/claim';
import { StatusBadge } from './StatusBadge';
import { Brain, Eye, Loader2 } from 'lucide-react';
import { useSocket } from "../hooks/SocketProvider";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

interface ClaimsDashboardProps {
  onViewPDFs: (claim: Claim) => void;
  handleRunAgentFlow: (claim: Claim) => void;
}

export const ClaimsDashboard: React.FC<ClaimsDashboardProps> = ({
  onViewPDFs,
  handleRunAgentFlow,
}) => {
  const [claims, setClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [socketRunning, setSocketRunning] = useState<boolean>(false);
  const { startSocket, clearSocket } = useSocket();
  console.log("startSocket", startSocket, clearSocket);

  const [collapsed, setCollapsed] = useState<boolean>(false);
  const [runningClaimRequestNo, setRunningClaimRequestNo] = useState<string | null>(null);

  useEffect(() => {
    const fetchClaims = async () => {
      setLoading(true);
      setError(null);
      try {
        const hardcodedClaimIds = [
          "SR0980652",
          "SR0981125",
          "SR0977608",
          "SR0105125",
          "SR0105127",
          "SR0975706",
          "SR0105118",
          "SR0105124"
        ];

        const fetchPromises = hardcodedClaimIds.map((claimReqNo) =>
          fetch(`${API_BASE_URL}/get_claim`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ claimReqNo }),
          }).then(async (res) => {
            if (!res.ok) throw new Error(`Failed to fetch claim ${claimReqNo}`);
            return await res.json();
          })
        );

        const results = await Promise.all(fetchPromises);
        const allClaims = results.flatMap(item => Array.isArray(item) ? item : [item]);
        setClaims(allClaims);
      } catch {
        setError('Error fetching claims');
      } finally {
        setLoading(false);
      }
    };

    fetchClaims();
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  const runAgentFlow = async (selectedClaim: Claim) => {
    handleRunAgentFlow(selectedClaim);
    setSocketRunning(true);
    setCollapsed(true);
    setRunningClaimRequestNo(selectedClaim.claimRequestNo);
    try {
      await startSocket();
      // const response = await fetch(`http://127.0.0.1:5000/run_validation2?claim_number=${selectedClaim.claimRequestNo}`);
      const response = await fetch(`${API_BASE_URL}/run_validation2?claim_number=${selectedClaim.claimRequestNo}`);
      if (!response.ok) {
        throw new Error('Failed to fetch screening data');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setSocketRunning(false);
      clearSocket();
      setRunningClaimRequestNo(null);
      setCollapsed(false);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Agentic AI Claims Processing Dashboard
        </h1>
        <p className="text-gray-600">
          Manage and process insurance claims with AI-powered workflow automation
        </p>
      </div>

      {loading && <p className="mb-4 text-gray-600">Loading claims...</p>}
      {error && <p className="mb-4 text-red-600">{error}</p>}

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr className='bg-gray-800 text-white'>
                <th className="px-6 py-3 text-center text-xs font-bold uppercase tracking-wider">Claim Request No</th>
                <th className="px-6 py-3 text-center text-xs font-bold uppercase tracking-wider">Claim Type</th>
                <th className="px-6 py-3 text-center text-xs font-bold uppercase tracking-wider">Dependent Name</th>
                <th className="px-6 py-3 text-center text-xs font-bold uppercase tracking-wider">Submission Date</th>
                <th className="px-6 py-3 text-center text-xs font-bold uppercase tracking-wider">Claim Source</th>
                <th className="px-6 py-3 text-center text-xs font-bold uppercase tracking-wider">Screening Status</th>
                <th className="px-6 py-3 text-center text-xs font-bold uppercase tracking-wider">Amount Claimed</th>
                <th className="px-6 py-3 text-center text-xs font-bold uppercase tracking-wider">Main Member Name</th>
                <th className="px-6 py-3 text-center text-xs font-bold uppercase tracking-wider">
                  Actions
                  {claims.length > 0 && <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="ml-2 inline-flex items-center text-xs text-blue-600 hover:underline"
                  >
                    {collapsed ? "🔽" : "🔼"}
                  </button>}
                </th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-200">
              {claims
                .filter(claim => !collapsed || claim.claimRequestNo === runningClaimRequestNo)
                .map(claim => (
                  <tr
                    key={claim.claimRequestNo}
                    className={`
                      transition-colors
                      ${claim.claimRequestNo === runningClaimRequestNo
                        ? 'bg-green-400 hover:bg-green-500'
                        : 'hover:bg-gray-100'
                      }
                    `}
                  >
                    <td className="px-6 py-3 text-center text-sm text-gray-900">{claim.claimRequestNo}</td>
                    <td className="px-6 py-3 text-center text-sm text-gray-900">{claim.claimType}</td>
                    <td className="px-6 py-3 text-center text-sm text-gray-900">{claim.dependentName}</td>
                    <td className="px-6 py-3 text-center text-sm text-gray-900">{formatDate(claim.submissionDate)}</td>
                    <td className="px-6 py-3 text-center text-sm text-gray-900">{claim.claimSource}</td>
                    <td className="px-6 py-3 text-center">
                      <StatusBadge status={claim.screeningStatus} />
                    </td>
                    <td className="px-6 py-3 text-center text-sm text-gray-900">{claim.amountClaimed}</td>
                    <td className="px-6 py-3 text-center text-sm text-gray-900">{claim.mainMemberName}</td>
                    <td className="px-6 py-3 text-center">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => onViewPDFs(claim)}
                          className="flex items-center gap-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md transition-colors text-xs"
                        >
                          <Eye className="w-3 h-3" />
                          View DOC's
                        </button>

                        <button
                          onClick={() => runAgentFlow(claim)}
                          disabled={socketRunning}
                          className={`flex items-center gap-1 px-3 py-2 rounded-md transition-colors text-xs
                            ${socketRunning && claim.claimRequestNo !== runningClaimRequestNo
                              ? 'bg-blue-50 text-blue-300 cursor-not-allowed'
                              : 'bg-blue-100 hover:bg-blue-200 text-blue-700'
                            }
                            ${claim.claimRequestNo === runningClaimRequestNo &&
                            'bg-green-50 hover:bg-green-100 text-green-500 cursor-not-allowed'

                            }`
                          }
                        >
                          {claim.claimRequestNo === runningClaimRequestNo
                            ? (<> <Loader2 className="w-6 h-6 animate-spin" /> Running </>)
                            : (<> <Brain className="w-4 h-4" /> Run Agent Flow </>)
                          }
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
