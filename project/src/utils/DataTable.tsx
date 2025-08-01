import React from 'react';
import { splitAndCapitalize } from './config';

interface DataTableProps {
  title?: string;
  data: any | any[];
}

const DataTable: React.FC<DataTableProps> = ({ title, data }) => {
  if (!data) return null;

  let rows: any[] = [];
  let columns: string[] = [];

  if (Array.isArray(data)) {
    if (data.length === 0) return null;
    rows = data;
    columns = Object.keys(data[0]);
  } else if (typeof data === 'object') {
    rows = [data];
    columns = Object.keys(data);
  } else {
    return null; // not supported
  }
  

  return (
    <div className="overflow-x-auto mb-4">
      {title && <h5 className="text-md font-semibold text-gray-800 mt-4 mb-2">{title.toUpperCase()}</h5>}
      <table className="min-w-full table-auto border-collapse mt-4 bg-white rounded-lg shadow-md overflow-hidden">
        <thead>
          <tr className="bg-gray-800 text-white">
            {columns.map((col, idx) => (
              <th key={idx} className="px-6 py-3 text-center text-sm font-bold">{splitAndCapitalize(col)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIdx) => (
            <tr
              key={rowIdx}
              className={`border-t border-gray-200 ${rowIdx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}
            >
              {columns.map((col, colIdx) => {
                let value = row[col];
                if (Array.isArray(value)) value = value.join(', ');
                if (typeof value === 'object' && value !== null) value = JSON.stringify(value);
                if (value == null) value = 'N/A';
                return (
                  <td
                    key={colIdx}
                    className="px-6 py-4 text-center text-sm text-gray-700"
                  >
                    {value}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;
