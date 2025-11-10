import { useState, useEffect } from 'react';
import { verificationAPI } from '../services/api.service';
import toast from 'react-hot-toast';
import { 
  CheckCircleIcon, 
  ClockIcon, 
  DocumentMagnifyingGlassIcon,
  PlusIcon,
  XMarkIcon,
  ShieldCheckIcon,
  UserGroupIcon
} from '@heroicons/react/24/outline';

export default function VerifierDashboard() {
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [filter, setFilter] = useState<'all' | 'pending' | 'verified'>('all');

  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = async () => {
    try {
      const { data } = await verificationAPI.getRequests();
      setRequests(data.requests);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to load requests');
    }
  };

  const handleCreateRequest = async (formData: any) => {
    setLoading(true);
    try {
      await verificationAPI.createRequest(formData);
      toast.success('Verification request created successfully');
      setShowCreateForm(false);
      loadRequests();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to create request');
    } finally {
      setLoading(false);
    }
  };

  const filteredRequests = requests.filter(req => {
    if (filter === 'all') return true;
    return req.status === filter;
  });

  const stats = {
    total: requests.length,
    pending: requests.filter(r => r.status === 'pending').length,
    verified: requests.filter(r => r.status === 'verified').length
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Verifier Dashboard</h1>
              <p className="text-gray-600">Request and verify zero-knowledge proofs from contractors</p>
            </div>
            <button
              onClick={() => setShowCreateForm(true)}
              className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition shadow-lg"
            >
              <PlusIcon className="w-5 h-5" />
              New Request
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Requests</p>
                <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
              </div>
              <DocumentMagnifyingGlassIcon className="w-12 h-12 text-purple-500" />
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Pending</p>
                <p className="text-3xl font-bold text-gray-900">{stats.pending}</p>
              </div>
              <ClockIcon className="w-12 h-12 text-yellow-500" />
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Verified</p>
                <p className="text-3xl font-bold text-gray-900">{stats.verified}</p>
              </div>
              <CheckCircleIcon className="w-12 h-12 text-green-500" />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
          <div className="p-4 flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filter === 'all' 
                  ? 'bg-purple-100 text-purple-700' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              All ({stats.total})
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filter === 'pending' 
                  ? 'bg-yellow-100 text-yellow-700' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Pending ({stats.pending})
            </button>
            <button
              onClick={() => setFilter('verified')}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filter === 'verified' 
                  ? 'bg-green-100 text-green-700' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Verified ({stats.verified})
            </button>
          </div>
        </div>

        {/* Requests List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-semibold text-gray-900">Verification Requests</h2>
          </div>
          
          <div className="p-6">
            {filteredRequests.length === 0 ? (
              <div className="text-center py-12">
                <DocumentMagnifyingGlassIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 mb-4">
                  {filter === 'all' ? 'No requests yet' : `No ${filter} requests`}
                </p>
                {filter === 'all' && (
                  <button
                    onClick={() => setShowCreateForm(true)}
                    className="text-purple-600 hover:text-purple-700 font-medium"
                  >
                    Create your first request
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredRequests.map((req) => (
                  <div key={req._id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            req.status === 'verified' ? 'bg-green-100 text-green-800' :
                            req.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {req.status.toUpperCase()}
                          </span>
                          <span className="text-sm text-gray-500">
                            {new Date(req.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-2 mb-2">
                          <UserGroupIcon className="w-5 h-5 text-gray-400" />
                          <p className="text-gray-900 font-medium">
                            Contractor: {req.contractorId?.email || 'Not assigned'}
                          </p>
                        </div>
                        
                        <div className="mt-3">
                          <p className="text-sm font-medium text-gray-700 mb-2">Requested Fields:</p>
                          <div className="flex flex-wrap gap-2">
                            {req.requestedFields.map((field: string) => (
                              <span key={field} className="px-3 py-1 bg-purple-50 text-purple-700 text-sm rounded-lg font-medium">
                                {field.replace(/_/g, ' ').toUpperCase()}
                              </span>
                            ))}
                          </div>
                        </div>

                        {req.verifiedAt && (
                          <p className="text-sm text-gray-500 mt-3 flex items-center gap-2">
                            <ClockIcon className="w-4 h-4" />
                            Verified: {new Date(req.verifiedAt).toLocaleString()}
                          </p>
                        )}
                      </div>
                    </div>

                    {req.status === 'verified' && req.proof && (
                      <div className="mt-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                        <div className="flex items-start gap-3">
                          <ShieldCheckIcon className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-sm font-semibold text-green-900 mb-1">
                              ✓ Zero-Knowledge Proof Verified
                            </p>
                            <p className="text-xs text-green-700">
                              The contractor has successfully proven the requested attributes without revealing any raw data.
                              All cryptographic signatures have been validated.
                            </p>
                            <div className="mt-2 p-2 bg-white rounded border border-green-200">
                              <p className="text-xs text-gray-600 font-mono">
                                Proof Protocol: {req.proof.proof?.protocol || 'groth16'}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {req.status === 'pending' && (
                      <div className="mt-4 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                        <div className="flex items-center gap-2">
                          <ClockIcon className="w-5 h-5 text-yellow-600" />
                          <p className="text-sm text-yellow-800">
                            Waiting for contractor to submit proof...
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Create Request Modal */}
      {showCreateForm && (
        <CreateRequestModal
          onClose={() => setShowCreateForm(false)}
          onCreate={handleCreateRequest}
          loading={loading}
        />
      )}
    </div>
  );
}

function CreateRequestModal({ onClose, onCreate, loading }: any) {
  const [contractorId, setContractorId] = useState('');
  const [selectedFields, setSelectedFields] = useState<string[]>([]);

  const availableFields = [
    { value: 'age_over_18', label: 'Age Over 18', description: 'Verify age without revealing exact date of birth' },
    { value: 'age_over_21', label: 'Age Over 21', description: 'Verify legal drinking age' },
    { value: 'country', label: 'Country of Residence', description: 'Verify country without full address' },
    { value: 'identity_verified', label: 'Identity Verified', description: 'Confirm identity verification status' },
    { value: 'employment_status', label: 'Employment Status', description: 'Verify employment without employer details' },
    { value: 'credit_score_range', label: 'Credit Score Range', description: 'Verify credit range without exact score' }
  ];

  const toggleField = (field: string) => {
    setSelectedFields(prev => 
      prev.includes(field) 
        ? prev.filter(f => f !== field)
        : [...prev, field]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedFields.length === 0) {
      toast.error('Please select at least one field');
      return;
    }
    onCreate({ contractorId, requestedFields: selectedFields });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-gray-900">Create Verification Request</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Contractor ID
            </label>
            <input
              type="text"
              value={contractorId}
              onChange={(e) => setContractorId(e.target.value)}
              placeholder="Enter contractor's user ID"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              You can find the contractor ID in your system or ask them to provide it
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Select Fields to Verify ({selectedFields.length} selected)
            </label>
            <div className="space-y-2">
              {availableFields.map((field) => (
                <div
                  key={field.value}
                  onClick={() => toggleField(field.value)}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition ${
                    selectedFields.includes(field.value)
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={selectedFields.includes(field.value)}
                      onChange={() => {}}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{field.label}</p>
                      <p className="text-sm text-gray-600 mt-1">{field.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <p className="text-sm text-purple-800">
              <strong>🔐 Privacy Guarantee:</strong> The contractor will generate a zero-knowledge proof 
              that proves these attributes without revealing any underlying personal data.
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={loading || selectedFields.length === 0}
              className="flex-1 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 font-medium transition"
            >
              {loading ? 'Creating Request...' : 'Create Request'}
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
