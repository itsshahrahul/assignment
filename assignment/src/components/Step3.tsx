import React from "react";

export default function Step3({ data, onBack }: { data: any; onBack: () => void }) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Confirm Your Details</h2>
      <div className="mb-4">
        <p><strong>Name:</strong> {data.name}</p>
        <p><strong>Email:</strong> {data.email}</p>
        <p><strong>Gender:</strong> {data.gender}</p>
        <p><strong>Address:</strong> {data.address}</p>
        <p><strong>City:</strong> {data.city}</p>
        <p><strong>Country:</strong> {data.country}</p>
      </div>

      <div className="flex justify-between">
        <button type="button" onClick={onBack} className="bg-gray-400 text-white px-4 py-2 rounded">
          Back
        </button>
        <button type="button" onClick={() => alert("Form submitted!")} className="bg-green-500 text-white px-4 py-2 rounded">
          Submit
        </button>
      </div>
    </div>
  );
}
