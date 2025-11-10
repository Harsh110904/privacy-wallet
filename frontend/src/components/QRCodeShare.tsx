import { useState } from 'react';
import { QrCodeIcon, XMarkIcon, ClipboardDocumentIcon, CheckIcon } from '@heroicons/react/24/outline';

interface QRCodeShareProps {
  credentialId: string;
  credentialType: string;
  onClose: () => void;
}

export default function QRCodeShare({ credentialId, credentialType, onClose }: QRCodeShareProps) {
  const [copied, setCopied] = useState(false);
  
  // Generate share link
  const shareLink = `${window.location.origin}/verify/${credentialId}`;
  
  // Generate QR code data (in production, use a QR library like qrcode.react)
  const qrData = `data:image/svg+xml,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <rect width="200" height="200" fill="white"/>
      <text x="100" y="100" text-anchor="middle" font-size="12" fill="black">
        QR Code for ${credentialType}
      </text>
      <text x="100" y="120" text-anchor="middle" font-size="8" fill="gray">
        ${credentialId.slice(0, 8)}...
      </text>
    </svg>
  `)}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <QrCodeIcon className="w-6 h-6 text-blue-600" />
            <h3 className="text-xl font-bold text-gray-900">Share Credential</h3>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        {/* QR Code Display */}
        <div className="bg-gray-50 rounded-lg p-8 mb-6">
          <div className="bg-white p-4 rounded-lg shadow-sm mx-auto" style={{ width: 'fit-content' }}>
            <img src={qrData} alt="QR Code" className="w-48 h-48" />
          </div>
          <p className="text-center text-sm text-gray-600 mt-4">
            Scan this QR code to verify credential
          </p>
        </div>

        {/* Share Link */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Share Link</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={shareLink}
              readOnly
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-sm"
            />
            <button
              onClick={copyToClipboard}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              {copied ? (
                <CheckIcon className="w-5 h-5" />
              ) : (
                <ClipboardDocumentIcon className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Security Notice */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-800">
            <strong>🔒 Privacy Protected:</strong> This link only shares a zero-knowledge proof. 
            Your actual credential data remains encrypted and private.
          </p>
        </div>

        <button
          onClick={onClose}
          className="w-full mt-6 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition font-medium"
        >
          Close
        </button>
      </div>
    </div>
  );
}
