
import React from 'react';
import { AlertTriangleIcon } from './Icons';

interface ErrorDisplayProps {
  message: string;
}

const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message }) => {
  return (
    <div
      className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-lg shadow-md"
      role="alert"
    >
      <div className="flex">
        <div className="py-1">
            <AlertTriangleIcon className="w-6 h-6 text-red-500 mr-4"/>
        </div>
        <div>
          <p className="font-bold">An Error Occurred</p>
          <p>{message}</p>
        </div>
      </div>
    </div>
  );
};

export default ErrorDisplay;
