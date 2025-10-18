import React from "react";

export default function CriteriaSection() {
  return (
    <>
      <div className="flex flex-col items-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">Criteria</h1>
      </div>
      <div className="flex justify-center gap-6">
          <div className="bg-linear-to-r from-cyan-500 to-blue-500 rounded-lg shadow-md p-6 max-w-1/3">
            {/* add icon */}
            <b>Location:</b>
            <p>Only 5 minutes walk from LRT Damai</p>
          </div>
          <div className="bg-linear-to-r from-cyan-500 to-blue-500 rounded-lg shadow-md p-6 max-w-1/3">
            {/* add icon */}
            <b>Renter:</b>
            <p>Only single female is accepted</p>
          </div>
          <div className="bg-linear-to-r from-cyan-500 to-blue-500 rounded-lg shadow-md p-6 max-w-1/3">
            {/* add icon */}
            <b>Location:</b>
            <p>Only 5 minutes walk from LRT Damai</p>
          </div>
      </div>
    </>
  );
}
