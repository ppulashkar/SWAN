import React, { useState } from 'react';
import { X, Download, FileText, ExternalLink } from 'lucide-react';
import { Claim } from '../types/claim';

interface PDFViewerModalProps {
  claim: Claim;
  pdfUrls: string[];
  onClose: () => void;
}

export const PDFViewerModal: React.FC<PDFViewerModalProps> = ({
  claim,
  pdfUrls,
  onClose,
}) => {
  const [selectedPdfIndex, setSelectedPdfIndex] = useState(0);

  const mockPdfUrls = [
    'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    'https://www.africau.edu/images/default/sample.pdf',
  ];

  const activePdfUrls = pdfUrls.length > 0 ? pdfUrls : mockPdfUrls;

  const handleDownload = (url: string, index: number) => {
    fetch(url)
      .then(res => {
        const disposition = res.headers.get('Content-Disposition');
        let filename = `document-${index + 1}`;
  
        // Try to extract filename from Content-Disposition header if present
        if (disposition && disposition.includes('filename=')) {
          const match = disposition.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/);
          if (match != null && match[1]) {
            filename = match[1].replace(/['"]/g, '');
          }
        }
  
        return res.blob().then(blob => ({ blob, filename }));
      })
      .then(({ blob, filename }) => {
        const extension = blob.type.split('/')[1] || 'bin'; // fallback if unknown
        if (!filename.includes('.')) {
          filename += `.${extension}`;
        }
  
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = filename;
        document.body.appendChild(link);
        link.click();
  
        // Clean up
        URL.revokeObjectURL(link.href);
        document.body.removeChild(link);
      })
      .catch(err => {
        console.error('Download failed', err);
      });
  };
  
  const handleExternalOpen = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              Document Viewer
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Claim: {claim.claimRequestNo} - {claim.mainMemberName}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex h-[calc(90vh-100px)]">
          {/* Document List */}
          <div className="w-80 border-r border-gray-200 bg-gray-50 overflow-y-auto">
            <div className="p-4">
              <h3 className="font-medium text-gray-900 mb-3">Documents</h3>
              <div className="space-y-2">
                {activePdfUrls.map((url, index) => (
                  <div
                    key={index}
                    className={`border rounded-lg p-3 cursor-pointer transition-all ${selectedPdfIndex === index
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 bg-white hover:bg-gray-50'
                      }`}
                    onClick={() => setSelectedPdfIndex(index)}
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-gray-500" />
                      <div className="flex-1">
                        <p className="font-medium text-sm text-gray-900">
                          Document {index + 1}
                        </p>
                        <p className="text-xs text-gray-500">
                          PDF Document
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mt-3">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDownload(url, index);
                        }}
                        className="flex items-center gap-1 px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 rounded transition-colors"
                      >
                        <Download className="w-3 h-3" />
                        Download
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleExternalOpen(url);
                        }}
                        className="flex items-center gap-1 px-2 py-1 text-xs bg-blue-100 hover:bg-blue-200 text-blue-700 rounded transition-colors"
                      >
                        <ExternalLink className="w-3 h-3" />
                        Open
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* PDF Viewer */}
          <div className="flex-1 bg-gray-100">
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  PDF Document Preview
                </h3>
                <p className="text-gray-600 mb-4">
                  Document {selectedPdfIndex + 1} of {activePdfUrls.length}
                </p>
                <div className="space-y-2">
                  <button
                    onClick={() => handleExternalOpen(activePdfUrls[selectedPdfIndex])}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors mx-auto"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Open in New Tab
                  </button>
                  <button
                    onClick={() => handleDownload(activePdfUrls[selectedPdfIndex], selectedPdfIndex)}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors mx-auto"
                  >
                    <Download className="w-4 h-4" />
                    Download PDF
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};