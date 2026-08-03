import React from 'react';
import { MarketInsight } from '../types';

interface InsightModalProps {
  insight: MarketInsight | null;
  onClose: () => void;
}

export const InsightModal: React.FC<InsightModalProps> = ({
  insight,
  onClose,
}) => {
  if (!insight) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 md:p-8 border border-[#c6c6cd] animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#6cf8bb]/30 flex items-center justify-center text-[#006c49]">
              <span className="material-symbols-outlined">insights</span>
            </div>
            <h3 className="font-headline-md text-xl font-bold text-black">
              {insight.analysisTitle}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#eceef0] transition-colors text-[#45464d]"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="w-full h-44 rounded-xl overflow-hidden mb-6 border border-[#c6c6cd]">
          <img
            src={insight.imageUrl}
            alt={insight.imageAlt}
            className="w-full h-full object-cover"
          />
        </div>

        <p className="text-[#45464d] text-sm mb-6 leading-relaxed">
          {insight.description}
        </p>

        <div className="bg-[#f2f4f6] rounded-xl p-5 mb-6 space-y-3">
          <h4 className="font-label-md text-xs uppercase tracking-wider text-[#45464d]">
            Key Takeaways & Metrics
          </h4>
          <ul className="space-y-2">
            {insight.analysisDetails.map((detail, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-black">
                <span className="material-symbols-outlined text-[#006c49] text-base shrink-0 mt-0.5">
                  check_circle
                </span>
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl bg-[#006c49] text-white font-label-md hover:opacity-90 transition-opacity shadow-md"
          >
            Acknowledge Insight
          </button>
        </div>
      </div>
    </div>
  );
};
