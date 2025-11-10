import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-hot-toast';
import { Copy, Check, Plus, Send, Download, QrCode, Key, Lock } from 'lucide-react';

interface Credential {
  id: string;
  type: string;
  issuer: string;
  issueDate: string;
  expiryDate: string;
  status: 'active' | 'expired' | 'revoked';
  attributes: Record<string, string>;
}

const Wallet = () => {
  const { currentUser } = useAuth();
  const [credentials, setCredentials] = useState<Credential[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'credentials' | 'requests'>('credentials');
  const [showAddCredential, setShowAddCredential] = useState(false);
  const [newCredential, setNewCredential] = useState({
    type: 'ID',
    issuer: '',
    expiryDate: '',
    attributes: {
      name: '',
      value: ''
    }
  });

  useEffect(() => {
    // Simulate loading credentials
    const loadCredentials = async () => {
      try {
        // In a real app, this would be an API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Mock data
        const mockCredentials: Credential[] = [
          {
            id: 'cred_1234567890',
            type: 'Government ID',
            issuer: 'Government Services',
            issueDate: '2025-01-15',
            expiryDate: '2030-01-15',
            status: 'active',
            attributes: {
              'Full Name': 'John Doe',
              'Date of Birth': '1990-05-15',
              'Nationality': 'US',
              'ID Number': 'US123456789'
            }
          },
          {
            id: 'cred_9876543210',
            type: 'Proof of Address',
            issuer: 'Utility Company',
            issueDate: '2025-03-20',
            expiryDate: '2026-03-20',
            status: 'active',
            attributes: {
              'Full Name': 'John Doe',
              'Address': '123 Main St, Anytown, USA',
              'Valid Until': '2026-03-20'
            }
          },
          {
            id: 'cred_5678901234',
            type: 'Membership',
            issuer: 'Premium Club',
            issueDate: '2024-12-01',
            expiryDate: '2025-11-30',
            status: 'active',
            attributes: {
              'Member Name': 'John Doe',
              'Membership Level': 'Gold',
              'Member Since': '2023-01-15'
            }
          }
        ];
        
        setCredentials(mockCredentials);
      } catch (error) {
        console.error('Error loading credentials:', error);
        toast.error('Failed to load credentials');
      } finally {
        setIsLoading(false);
      }
    };

    loadCredentials();
  }, []);

  const handleCopyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    toast.success('Copied to clipboard');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleAddCredential = () => {
    // In a real app, this would be an API call
    toast.success('Credential added successfully');
    setShowAddCredential(false);
    setNewCredential({
      type: 'ID',
      issuer: '',
      expiryDate: '',
      attributes: {
        name: '',
        value: ''
      }
    });
  };

  const handleShareCredential = (credentialId: string) => {
    // In a real app, this would open a share dialog
    toast.success(`Sharing credential ${credentialId}`);
  };

  const handleDownloadCredential = (credentialId: string) => {
    // In a real app, this would download the credential
    toast.success(`Downloading credential ${credentialId}`);
  };

  const getStatusBadge = (status: string) => {
    const statusClasses = {
      active: 'bg-green-100 text-green-800',
      expired: 'bg-yellow-100 text-yellow-800',
      revoked: 'bg-red-100 text-red-800'
    };
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusClasses[status as keyof typeof statusClasses]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-2xl font-bold text-gray-900">My Wallet</h1>
          <p className="mt-2 text-sm text-gray-700">
            Manage your digital credentials and identity documents
          </p>
        </div>
        <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
          <button
            type="button"
            onClick={() => setShowAddCredential(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            <Plus className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
            Add Credential
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('credentials')}
            className={`${activeTab === 'credentials' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
          >
            My Credentials
          </button>
          <button
            onClick={() => setActiveTab('requests')}
            className={`${activeTab === 'requests' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
          >
            Verification Requests
          </button>
        </nav>
      </div>

      {activeTab === 'credentials' ? (
        <div className="bg-white shadow overflow-hidden sm:rounded-lg">
          {credentials.length === 0 ? (
            <div className="text-center py-12">
              <Key className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No credentials</h3>
              <p className="mt-1 text-sm text-gray-500">
                Get started by adding a new credential.
              </p>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => setShowAddCredential(true)}
                  className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  <Plus className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
                  Add Credential
                </button>
              </div>
            </div>
          ) : (
            <ul className="divide-y divide-gray-200">
              {credentials.map((credential) => (
                <li key={credential.id}>
                  <div className="px-4 py-4 sm:px-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
                          <Lock className="h-5 w-5 text-indigo-600" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-indigo-600">
                            {credential.type}
                          </div>
                          <div className="text-sm text-gray-500">
                            Issued by {credential.issuer}
                          </div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          type="button"
                          onClick={() => handleCopyToClipboard(credential.id, credential.id)}
                          className="inline-flex items-center px-2.5 py-1.5 border border-gray-300 shadow-sm text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                        >
                          {copiedId === credential.id ? (
                            <>
                              <Check className="-ml-0.5 mr-1.5 h-4 w-4 text-green-500" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="-ml-0.5 mr-1.5 h-4 w-4 text-gray-400" />
                              Copy ID
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleShareCredential(credential.id)}
                          className="inline-flex items-center px-2.5 py-1.5 border border-gray-300 shadow-sm text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                        >
                          <Send className="-ml-0.5 mr-1.5 h-4 w-4 text-gray-400" />
                          Share
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDownloadCredential(credential.id)}
                          className="inline-flex items-center px-2.5 py-1.5 border border-gray-300 shadow-sm text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                        >
                          <Download className="-ml-0.5 mr-1.5 h-4 w-4 text-gray-400" />
                          Download
                        </button>
                      </div>
                    </div>
                    <div className="mt-4">
                      <div className="flex flex-wrap gap-2 mb-3">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          Issued: {new Date(credential.issueDate).toLocaleDateString()}
                        </span>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                          Expires: {new Date(credential.expiryDate).toLocaleDateString()}
                        </span>
                        {getStatusBadge(credential.status)}
                      </div>
                      <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {Object.entries(credential.attributes).map(([key, value]) => (
                          <div key={key} className="text-sm">
                            <dt className="font-medium text-gray-500">{key}</dt>
                            <dd className="mt-1 text-gray-900">{value}</dd>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <div className="bg-white shadow overflow-hidden sm:rounded-lg">
          <div className="px-4 py-5 sm:px-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900">Verification Requests</h3>
            <p className="mt-1 max-w-2xl text-sm text-gray-500">
              Manage requests to verify your credentials
            </p>
          </div>
          <div className="border-t border-gray-200">
            <div className="px-4 py-5 sm:p-6 text-center">
              <QrCode className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No verification requests</h3>
              <p className="mt-1 text-sm text-gray-500">
                You don't have any pending verification requests.
              </p>
              <div className="mt-6">
                <button
                  type="button"
                  className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  <QrCode className="-ml-1 mr-2 h-5 w-5" />
                  Scan QR Code
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Credential Modal */}
      {showAddCredential && (
        <div className="fixed z-10 inset-0 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity" aria-hidden="true">
              <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
            </div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">
              &#8203;
            </span>
            <div className="inline-block align-bottom bg-white rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full sm:p-6">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">
                    Add New Credential
                  </h3>
                  <button
                    type="button"
                    className="bg-white rounded-md text-gray-400 hover:text-gray-500 focus:outline-none"
                    onClick={() => setShowAddCredential(false)}
                  >
                    <span className="sr-only">Close</span>
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
                <div className="mt-5">
                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="credentialType"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Credential Type
                      </label>
                      <select
                        id="credentialType"
                        name="credentialType"
                        className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                        value={newCredential.type}
                        onChange={(e) =>
                          setNewCredential({ ...newCredential, type: e.target.value })
                        }
                      >
                        <option>ID</option>
                        <option>Passport</option>
                        <option>Driver's License</option>
                        <option>Proof of Address</option>
                        <option>Membership</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="issuer"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Issuer
                      </label>
                      <input
                        type="text"
                        name="issuer"
                        id="issuer"
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        placeholder="e.g., Government Services"
                        value={newCredential.issuer}
                        onChange={(e) =>
                          setNewCredential({ ...newCredential, issuer: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="expiryDate"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Expiry Date
                      </label>
                      <input
                        type="date"
                        name="expiryDate"
                        id="expiryDate"
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        value={newCredential.expiryDate}
                        onChange={(e) =>
                          setNewCredential({ ...newCredential, expiryDate: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Attributes
                      </label>
                      <div className="mt-1 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <input
                            type="text"
                            name="attributeName"
                            className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            placeholder="Attribute name"
                            value={newCredential.attributes.name}
                            onChange={(e) =>
                              setNewCredential({
                                ...newCredential,
                                attributes: {
                                  ...newCredential.attributes,
                                  name: e.target.value,
                                },
                              })
                            }
                          />
                        </div>
                        <div>
                          <input
                            type="text"
                            name="attributeValue"
                            className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            placeholder="Attribute value"
                            value={newCredential.attributes.value}
                            onChange={(e) =>
                              setNewCredential({
                                ...newCredential,
                                attributes: {
                                  ...newCredential.attributes,
                                  value: e.target.value,
                                },
                              })
                            }
                          />
                        </div>
                      </div>
                      <button
                        type="button"
                        className="mt-2 inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                      >
                        <Plus className="-ml-0.5 mr-1.5 h-3 w-3" />
                        Add Attribute
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-5 sm:mt-6 sm:grid sm:grid-cols-2 sm:gap-3 sm:grid-flow-row-dense">
                <button
                  type="button"
                  className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:col-start-2 sm:text-sm"
                  onClick={handleAddCredential}
                >
                  Add Credential
                </button>
                <button
                  type="button"
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:col-start-1 sm:text-sm"
                  onClick={() => setShowAddCredential(false)}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Wallet;
