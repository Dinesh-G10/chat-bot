import React from 'react';

export default function TableResponse({ data = [] }) {
    if (!data.length) return null;

    const columns = Object.keys(data[0]);

    return (
        <div className="overflow-x-auto mt-2">
            <table className="min-w-full border-collapse border">
                <thead>
                    <tr>
                        {columns.map((col) => (
                            <th
                                key={col}
                                className="px-3 py-2 bg-gray-100 dark:bg-gray-700 font-medium"
                            >
                                {col}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {data.map((row, idx) => (
                        <tr key={idx}>
                            {columns.map((col) => (
                                <td key={col} className="px-3 py-2 border-t">
                                    {String(row[col])}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
