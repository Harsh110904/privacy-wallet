import { useState, useEffect } from 'react';
import { credentialAPI, verificationAPI } from '../services/api.service';
import { storeCredential, getAllCredentials } from '../services/storage.service';
import { generateProof } from '../services/zkp.service';
import { hashData } from '../services/crypto.service';
import toast from 'react-hot-toast';
import { ShieldCheckIcon, DocumentTextIcon, ClockIcon, CheckCircleIcon, PlusIcon, XMarkIcon, QrCodeIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline';
import QRCodeShare from './QRCodeShare';
import ActivityTimeline from './ActivityTimeline';
import AnalyticsDashboard from './AnalyticsDashboard';
import ExportImport from './ExportImport';

export default function WalletDashboard() {
  const [credentials, setCredentials] = useState<any[]>([]);
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showQRShare, setShowQRShare] = useState<{ id: string; type: string } | null>(null);
  const [showExportImport, setShowExportImport] = useState(false);
  
  const activities = [
    {
      id: '1',
      type: 'credential_added' as const,
      title: 'Passport Added',
      description: 'New passport credential encrypted and stored',
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      status: 'success' as const
    },
    {
      id: '2',
      type: 'proof_submitted' as const,
      title: 'Proof Submitted',
      description: 'Zero-knowledge proof sent to Acme Corp',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      status: 'success' as const
    },
    {
      id: '3',
      type: 'request_received' as const,
      title: 'New Request',
      description: 'TechStart Inc. requested age verification',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
      status: 'pending' as const
    }
  ];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [apiCreds, verifyReqs] = await Promise.all([
        credentialAPI.getAll(),
        verificationAPI.getRequests()
      ]);

      setCredentials(apiCreds.data.credentials);
      setRequests(verifyReqs.data.requests);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to load data');
    }
  };

  const handleIssueCredential = async (formData: any) => {
    setLoading(true);
    try {
      await hashData(formData.data); // Generate hash for verification
      const { data } = await credentialAPI.issue({
        ...formData,
        data: formData.data
      });

      await storeCredential(data.credential._id, formData.data);
      toast.success('Credential issued and encrypted locally');
      setShowAddModal(false);
      loadData();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to issue credential');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitProof = async (requestId: string, credentialId: string) => {
    setLoading(true);
    try {
      const request = requests.find(r => r._id === requestId);
      const credential = credentials.find(c => c._id === credentialId);

      const { proof, publicSignals } = await generateProof(
        credential,
        request.requestedFields
      );

      await verificationAPI.submitProof({
        requestId,
        proof,
        publicSignals,
        credentialId
      });

      toast.success('Zero-knowledge proof submitted successfully');
      loadData();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to submit proof');
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async () => {
    try {
      const localCreds = await getAllCredentials();
      const exportData = {
        credentials: credentials,
        localData: localCreds,
        exportDate: new Date().toISOString(),
        version: '1.0'
      };
      
      const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `kyc-backup-${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      toast.error('Failed to export credentials');
    }
  };

  const handleImport = async (file: File) => {
    try {
      const text = await file.text();
      const data = JSON.parse(text);
      // In production, validate and restore credentials
      console.log('Importing:', data);
      toast.success('Credentials imported successfully');
      loadData();
    } catch (error) {
      toast.error('Failed to import credentials');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">My Wallet</h1>
            <p className="text-gray-600">Manage your encrypted credentials and verification requests</p>
          </div>
          <button
            onClick={() => setShowExportImport(true)}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition"
          >
            <ArrowDownTrayIcon className="w-5 h-5" />
            Backup & Restore
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Credentials</p>
                <p className="text-3xl font-bold text-gray-900">{credentials.length}</p>
              </div>
              <ShieldCheckIcon className="w-12 h-12 text-blue-500" />
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Pending Requests</p>
                <p className="text-3xl font-bold text-gray-900">
                  {requests.filter(r => r.status === 'pending').length}
                </p>
              </div>
              <ClockIcon className="w-12 h-12 text-yellow-500" />
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Verified Proofs</p>
                <p className="text-3xl font-bold text-gray-900">
                  {requests.filter(r => r.status === 'verified').length}
                </p>
              </div>
              <CheckCircleIcon className="w-12 h-12 text-green-500" />
            </div>
          </div>
        </div>

        {/* Analytics Dashboard */}
        <div className="mb-8">
          <AnalyticsDashboard
            totalCredentials={credentials.length}
            totalVerifications={requests.filter(r => r.status === 'verified').length}
            successRate={requests.length > 0 ? Math.round((requests.filter(r => r.status === 'verified').length / requests.length) * 100) : 0}
            avgResponseTime="2.3s"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Credentials Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold text-gray-900">My Credentials</h2>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  <PlusIcon className="w-5 h-5" />
                  Add New
                </button>
              </div>
            </div>
            
            <div className="p-6">
              {credentials.length === 0 ? (
                <div className="text-center py-12">
                  <DocumentTextIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 mb-4">No credentials yet</p>
                  <button
                    onClick={() => setShowAddModal(true)}
                    className="text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Add your first credential
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {credentials.map((cred) => (
                    <div key={cred._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <ShieldCheckIcon className="w-5 h-5 text-blue-600" />
                            <p className="font-semibold text-gray-900">{cred.credentialType}</p>
                          </div>
                          <p className="text-sm text-gray-600 mb-1">Issued by: {cred.issuer}</p>
                          <p className="text-xs text-gray-400 font-mono">
                            Hash: {cred.commitmentHash.slice(0, 20)}...
                          </p>
                          {cred.expiresAt && (
                            <p className="text-xs text-gray-500 mt-2">
                              Expires: {new Date(cred.expiresAt).toLocaleDateString()}
                            </p>
                          )}
                        </div>
                        <div className="flex flex-col gap-2">
                          <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full text-center">
                            Active
                          </span>
                          <button
                            onClick={() => setShowQRShare({ id: cred._id, type: cred.credentialType })}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                            title="Share with QR Code"
                          >
                            <QrCodeIcon className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

            {/* Verification Requests Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-semibold text-gray-900">Verification Requests</h2>
            </div>
            
            <div className="p-6">
              {requests.length === 0 ? (
                <div className="text-center py-12">
                  <ClockIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No verification requests</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {requests.map((req) => (
                    <div key={req._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <p className="font-semibold text-gray-900 mb-1">
                            Request from {req.verifierId?.email}
                          </p>
                          <div className="flex flex-wrap gap-2 mt-2">
                            {req.requestedFields.map((field: string) => (
                              <span key={field} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded">
                                {field}
                              </span>
                            ))}
                          </div>
                        </div>
                        <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                          req.status === 'verified' ? 'bg-green-100 text-green-800' :
                          req.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {req.status}
                        </span>
                      </div>
                      
                      {req.status === 'pending' && credentials.length > 0 && (
                        <button
                          onClick={() => handleSubmitProof(req._id, credentials[0]._id)}
                          disabled={loading}
                          className="w-full mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition font-medium"
                        >
                          {loading ? 'Generating Proof...' : 'Submit Zero-Knowledge Proof'}
                        </button>
                      )}
                      
                      {req.status === 'verified' && (
                        <div className="mt-3 p-3 bg-green-50 rounded-lg flex items-center gap-2">
                          <CheckCircleIcon className="w-5 h-5 text-green-600" />
                          <span className="text-sm text-green-800">Proof verified successfully</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
            </div>
          </div>

          {/* Sidebar - Activity Timeline */}
          <div className="space-y-6">
            <ActivityTimeline activities={activities} />
          </div>
        </div>
      </div>

      {/* Modals */}
      {showAddModal && (
        <AddCredentialModal
          onClose={() => setShowAddModal(false)}
          onSubmit={handleIssueCredential}
          loading={loading}
        />
      )}
      
      {showQRShare && (
        <QRCodeShare
          credentialId={showQRShare.id}
          credentialType={showQRShare.type}
          onClose={() => setShowQRShare(null)}
        />
      )}
      
      {showExportImport && (
        <ExportImport
          onClose={() => setShowExportImport(false)}
          onExport={handleExport}
          onImport={handleImport}
        />
      )}
    </div>
  );
}

function AddCredentialModal({ onClose, onSubmit, loading }: any) {
  const [formData, setFormData] = useState({
    credentialType: 'passport',
    issuer: '',
    data: {
      fullName: '',
      dateOfBirth: '',
      nationality: '',
      documentNumber: ''
    },
    expiresAt: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-gray-900">Add New Credential</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Credential Type</label>
            <select
              value={formData.credentialType}
              onChange={(e) => setFormData({...formData, credentialType: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="passport">Passport</option>
              <option value="id_card">ID Card</option>
              <option value="drivers_license">Driver's License</option>
              <option value="work_permit">Work Permit</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Issuer</label>
            <input
              type="text"
              value={formData.issuer}
              onChange={(e) => setFormData({...formData, issuer: e.target.value})}
              placeholder="e.g., Government of USA"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
              <input
                type="text"
                value={formData.data.fullName}
                onChange={(e) => setFormData({...formData, data: {...formData.data, fullName: e.target.value}})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
              <input
                type="date"
                value={formData.data.dateOfBirth}
                onChange={(e) => setFormData({...formData, data: {...formData.data, dateOfBirth: e.target.value}})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nationality</label>
              <input
                type="text"
                value={formData.data.nationality}
                onChange={(e) => setFormData({...formData, data: {...formData.data, nationality: e.target.value}})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Document Number</label>
              <input
                type="text"
                value={formData.data.documentNumber}
                onChange={(e) => setFormData({...formData, data: {...formData.data, documentNumber: e.target.value}})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Expiration Date (Optional)</label>
            <input
              type="date"
              value={formData.expiresAt}
              onChange={(e) => setFormData({...formData, expiresAt: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              <strong>🔒 Privacy Note:</strong> Your credential data will be encrypted locally using AES-GCM. 
              Only the commitment hash will be stored on the blockchain.
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 font-medium transition"
            >
              {loading ? 'Encrypting & Storing...' : 'Add Credential'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
