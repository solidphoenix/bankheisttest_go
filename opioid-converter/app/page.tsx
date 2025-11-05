"use client";

import { useState, useEffect } from "react";
import { opioids, calculateConversions, ConversionResult } from "@/lib/opioidData";

export default function Home() {
  const [selectedOpioid, setSelectedOpioid] = useState("morphine");
  const [selectedRoute, setSelectedRoute] = useState("IV");
  const [dose, setDose] = useState("");
  const [results, setResults] = useState<ConversionResult[]>([]);

  const availableRoutes = selectedOpioid ? Object.keys(opioids[selectedOpioid].routes) : [];

  useEffect(() => {
    if (availableRoutes.length > 0 && !availableRoutes.includes(selectedRoute)) {
      setSelectedRoute(availableRoutes[0]);
    }
  }, [selectedOpioid, availableRoutes, selectedRoute]);

  useEffect(() => {
    if (dose && parseFloat(dose) > 0) {
      const conversions = calculateConversions(selectedOpioid, selectedRoute, parseFloat(dose));
      setResults(conversions);
    } else {
      setResults([]);
    }
  }, [selectedOpioid, selectedRoute, dose]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Opioid Dosage Converter
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Convert opioid dosages across different medications and routes of administration.
            Results are sorted by duration of action (longest to shortest).
          </p>
          <div className="mt-4 inline-block bg-amber-100 border border-amber-300 rounded-lg px-4 py-2">
            <p className="text-amber-800 text-sm font-medium">
              ⚠️ For educational purposes only. Always consult clinical guidelines and healthcare professionals.
            </p>
          </div>
        </div>

        {/* Input Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Input Dosage</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Opioid Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Opioid Medication
              </label>
              <select
                value={selectedOpioid}
                onChange={(e) => setSelectedOpioid(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all bg-white text-gray-900"
              >
                {Object.entries(opioids).map(([key, opioid]) => (
                  <option key={key} value={key}>
                    {opioid.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Route Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Route of Administration
              </label>
              <select
                value={selectedRoute}
                onChange={(e) => setSelectedRoute(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all bg-white text-gray-900"
              >
                {availableRoutes.map((route) => (
                  <option key={route} value={route}>
                    {route}
                  </option>
                ))}
              </select>
            </div>

            {/* Dose Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Dose (mg)
              </label>
              <input
                type="number"
                value={dose}
                onChange={(e) => setDose(e.target.value)}
                placeholder="Enter dose"
                min="0"
                step="0.1"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-gray-900"
              />
            </div>
          </div>

          {dose && parseFloat(dose) > 0 && (
            <div className="mt-6 p-4 bg-indigo-50 rounded-lg border border-indigo-200">
              <p className="text-indigo-900 font-medium">
                Input: {dose} mg {opioids[selectedOpioid].name} ({selectedRoute})
              </p>
              <p className="text-indigo-700 text-sm mt-1">
                MME: {results[0]?.mme || 0} mg morphine equivalents
              </p>
            </div>
          )}
        </div>

        {/* Results */}
        {results.length > 0 && (
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-gray-800">
                Equivalent Doses
              </h2>
              <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                {results.length} conversions
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                      Opioid
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                      Route
                    </th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">
                      Dose (mg)
                    </th>
                    <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">
                      Onset
                    </th>
                    <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">
                      Peak
                    </th>
                    <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">
                      Duration
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((result, index) => (
                    <tr
                      key={`${result.opioid}-${result.route}-${index}`}
                      className="border-b border-gray-100 hover:bg-indigo-50 transition-colors"
                    >
                      <td className="py-4 px-4 font-medium text-gray-900">
                        {result.opioid}
                      </td>
                      <td className="py-4 px-4">
                        <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-1 rounded">
                          {result.route}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right font-semibold text-gray-900">
                        {result.dose}
                      </td>
                      <td className="py-4 px-4 text-center text-gray-600 text-sm">
                        {result.onset}
                      </td>
                      <td className="py-4 px-4 text-center text-gray-600 text-sm">
                        {result.peak}
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className="inline-block bg-purple-100 text-purple-800 text-sm font-semibold px-3 py-1 rounded-full">
                          {result.duration}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-gray-700 text-sm">
                <strong>Note:</strong> Results are sorted by duration of action (longest to shortest).
                Conversion factors are based on standard equianalgesic tables and may vary based on
                individual patient factors, tolerance, and clinical context.
              </p>
            </div>
          </div>
        )}

        {/* Empty State */}
        {results.length === 0 && (
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center border border-gray-100">
            <div className="text-6xl mb-4">💊</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              Enter a dose to see conversions
            </h3>
            <p className="text-gray-500">
              Select an opioid, route of administration, and enter a dose above to calculate equivalent doses.
            </p>
          </div>
        )}

        {/* Footer */}
        <div className="mt-12 text-center text-gray-500 text-sm">
          <p>
            Conversion factors based on standard equianalgesic tables and pharmacokinetic data.
          </p>
          <p className="mt-2">
            MME = Morphine Milligram Equivalent | IV = Intravenous | SC = Subcutaneous | 
            PO = Oral | IM = Intramuscular | SL = Sublingual | ER = Extended Release
          </p>
        </div>
      </div>
    </div>
  );
}
