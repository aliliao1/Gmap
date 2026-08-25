import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { RouteGroup } from '../types';
import { X, ExternalLink, QrCode } from 'lucide-react';

interface QrCodeModalProps {
  group: RouteGroup | null;
  onClose: () => void;
}

export const QrCodeModal: React.FC<QrCodeModalProps> = ({ group, onClose }) => {
  if (!group) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <QrCode className="w-5 h-5 text-blue-600" />
            <h3 className="font-bold text-slate-900 text-base">
              手機掃描開啟群組 {group.groupIndex}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="py-6 flex flex-col items-center text-center">
          <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm mb-4">
            <QRCodeSVG value={group.googleMapsUrl} size={200} level="M" includeMargin={true} />
          </div>

          <p className="text-sm font-bold text-slate-900 mb-1">{group.title}</p>
          <p className="text-xs text-slate-500 mb-4">
            請使用手機相機或 LINE / Google 鏡頭掃描以上 QR Code，即可直接以手機 Google Maps App 開啟路徑導航。
          </p>

          <a
            href={group.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
          >
            <ExternalLink className="w-4 h-4" />
            在電腦瀏覽器直接開啟
          </a>
        </div>
      </div>
    </div>
  );
};
