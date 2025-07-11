import React, { useState } from 'react';
const Accordion = ({ title, content }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="mb-4 border rounded-lg shadow">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full text-left px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-t-lg focus:outline-none"
            >
                <span className="font-medium text-gray-700">{title}</span>
            </button>
            {isOpen && (
                <div className="p-4 bg-white border-t">
                    <p className="text-gray-700">{content}</p>
                </div>
            )}
        </div>
    );
};
export { Accordion };