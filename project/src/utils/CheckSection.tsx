import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { statusColors, splitAndCapitalize } from "./config";

interface CheckSectionProps {
  check: any;
  checkName: string;
}

export default function CheckSection({ check, checkName }: CheckSectionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const config = statusColors(check?.Status?.toLowerCase())

  return (
    <div key={checkName} className="mb-6 border rounded-lg shadow-sm">
      {/* Header with toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={` transition-colors rounded-lg w-full flex justify-between items-center px-4 py-3 text-left ${config?.bgLightColor} ${config.borderColor} hover:bg-gray-100`}
      >
        <div className="flex items-center gap-4">
          {isOpen ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
          <span className="text-md font-semibold text-gray-900">{checkName}</span>
        </div>
        <span className={`text-sm font-medium ${config?.textDeepColor}`}>Status: {config?.statusText}</span>
      </button>

      {/* Collapsible content */}
      {isOpen && (
        <div className="p-4 bg-white">
          {/* {check?.ExtractedFields && (
            <table className="min-w-full table-auto border-collapse mt-2 rounded-md overflow-hidden">
              <thead>
                <tr className="bg-gray-800 text-white">
                  <th className="px-6 py-3 text-center text-sm font-bold">Field</th>
                  <th className="px-6 py-3 text-center text-sm font-bold">Value</th>
                  <th className="px-6 py-3 text-center text-sm font-bold">Confidence Score</th>
                </tr>
              </thead>
              <tbody>
                {check.ExtractedFields.map((field: any, index: number) => (
                  <tr
                    key={index}
                    className={`border-t border-gray-200 ${
                      index % 2 === 0 ? "bg-gray-50" : "bg-white"
                    }`}
                  >
                    <td className="px-6 py-4 text-center text-sm text-gray-700">{field.ExtractedFromDocument}</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-700">{field.FieldValue}</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-700">{field.ConfidenceScore}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )} */}
          {Array.isArray(check?.ExtractedFields) && check.ExtractedFields.length > 0 && (
            <table className="min-w-full table-auto border-collapse mt-2 rounded-md overflow-hidden">
              <thead>
                <tr className="bg-gray-800 text-white">
                  {Object.keys(check.ExtractedFields[0]).map((key) => (
                    <th
                      key={key}
                      className="px-6 py-3 text-center text-sm font-bold"
                    >
                      {splitAndCapitalize(key) || key}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {check.ExtractedFields.map((field: any, index: number) => (
                  <tr
                    key={index}
                    className={`border-t border-gray-200 ${index % 2 === 0 ? "bg-gray-50" : "bg-white"
                      }`}
                  >
                    {Object.values(field).map((value, i) => (
                      <td
                        key={i}
                        className="px-6 py-4 text-center text-sm text-gray-700"
                      >
                        {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}


          {check?.ValidationAnalysis && (
            <div className="mt-4">
              <h5 className="text-sm font-medium text-gray-700">Validation Analysis:</h5>
              <ul className="list-disc pl-5 space-y-1">
                {check.ValidationAnalysis.map((analysis: string, index: number) => (
                  <li key={index} className="text-sm text-gray-600">
                    {analysis}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
