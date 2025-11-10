import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-hot-toast';
import { CheckCircle, XCircle, Clock, FileText, Search, Loader2, AlertCircle } from 'lucide-react';

interface Document {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  name: string;
  type: 'id' | 'address' | 'passport' | 'other';
  status: 'pending' | 'verified' | 'rejected';
  uploadedAt: Date;
  verifiedAt?: Date;
  verifiedBy?: string;
  rejectionReason?: string;
}

const VerifierDashboard = () => {
  const { currentUser } = useAuth();
  const [documents, setDocuments] = useState<Document[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'verified' | 'rejected'>('all');
  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    // Simulate loading documents
    const loadDocuments = async () => {
      try {
        // In a real app, this would be an API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Mock data
        const mockDocuments: Document[] = [
          {
            id: '1',
            userId: 'user1',
            userName: 'John Doe',
            userEmail: 'john@example.com',
            name: 'Passport.pdf',
            type: 'passport',
            status: 'pending',
            uploadedAt: new Date('2025-11-05'),
          },
          {
            id: '2',
            userId: 'user2',
            userName: 'Jane Smith',
            userEmail: 'jane@example.com',
            name: 'Driving License.pdf',
            type: 'id',
            status: 'verified',
            uploadedAt: new Date('2025-10-28'),
            verifiedAt: new Date('2025-10-29'),
            verifiedBy: 'verifier@example.com',
          },
          {
            id: '3',
            userId: 'user3',
            userName: 'Bob Johnson',
            userEmail: 'bob@example.com',
            name: 'Utility Bill.pdf',
            type: 'address',
            status: 'rejected',
            uploadedAt: new Date('2025-10-20'),
            verifiedAt: new Date('2025-10-21'),
            verifiedBy: 'verifier@example.com',
            rejectionReason: 'Document is expired',
          },
        ];
        
        setDocuments(mockDocuments);
      } catch (error) {
        console.error('Error loading documents:', error);
        toast.error('Failed to load documents');
      } finally {
        setIsLoading(false);
      }
    };

    loadDocuments();
  }, []);

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = 
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.userEmail.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || doc.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleVerify = async (docId: string) => {
    if (!currentUser) return;
    
    setIsProcessing(true);
    
    try {
      // In a real app, this would be an API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setDocuments(docs =>
        docs.map(doc =>
          doc.id === docId
            ? {
                ...doc,
                status: 'verified',
                verifiedAt: new Date(),
                verifiedBy: currentUser.email || 'verifier',
                rejectionReason: undefined,
              }
            : doc
        )
      );
      
      setSelectedDoc(null);
      toast.success('Document verified successfully');
    } catch (error) {
      console.error('Error verifying document:', error);
      toast.error('Failed to verify document');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReject = async () => {
    if (!selectedDoc || !rejectionReason.trim()) return;
    
    setIsProcessing(true);
    
    try {
      // In a real app, this would be an API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setDocuments(docs =>
        docs.map(doc =>
          doc.id === selectedDoc.id
            ? {
                ...doc,
                status: 'rejected',
                verifiedAt: new Date(),
                verifiedBy: currentUser?.email || 'verifier',
                rejectionReason: rejectionReason.trim(),
              }
            : doc
        )
      );
      
      setSelectedDoc(null);
      setRejectionReason('');
      toast.success('Document rejected');
    } catch (error) {
      console.error('Error rejecting document:', error);
      toast.error('Failed to reject document');
    } finally {
      setIsProcessing(false);
    }
  };

  const getStatusBadge = (status: Document['status']) => {
    switch (status) {
      case 'verified':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            <CheckCircle className="w-3 h-3 mr-1" />
            Verified
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
            <XCircle className="w-3 h-3 mr-1" />
            Rejected
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
            <Clock className="w-3 h-3 mr-1" />
            Pending
          </span>
        );
    }
  };

  const getDocumentType = (type: Document['type']) => {
    const types = {
      id: 'ID Document',
      address: 'Proof of Address',
      passport: 'Passport',
      other: 'Other',
    };
    return types[type] || 'Document';
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
        <span className="sr-only">Loading...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-2xl font-bold text-gray-900">Verifier Dashboard</h1>
          <p className="mt-2 text-sm text-gray-700">
            Review and verify user-submitted KYC documents
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white shadow rounded-lg p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <label htmlFor="search" className="sr-only">
              Search
            </label>
            <div className="relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" aria-hidden="true" />
              </div>
              <input
                type="text"
                name="search"
                id="search"
                className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md"
                placeholder="Search by name, email, or document..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="w-full sm:w-48">
            <label htmlFor="status" className="sr-only">
              Status
            </label>
            <select
              id="status"
              name="status"
              className="block w-full rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="verified">Verified</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>
      </div>

      {/* Documents Table */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  User
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Document
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Type
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Uploaded
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Status
                </th>
                <th scope="col" className="relative px-6 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredDocuments.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-4 text-center text-sm text-gray-500">
                    No documents found
                  </td>
                </tr>
              ) : (
                filteredDocuments.map((doc) => (
                  <tr key={doc.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{doc.userName}</div>
                      <div className="text-sm text-gray-500">{doc.userEmail}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <FileText className="flex-shrink-0 h-5 w-5 text-gray-400" />
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{doc.name}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{getDocumentType(doc.type)}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">
                        {new Date(doc.uploadedAt).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(doc.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        type="button"
                        onClick={() => setSelectedDoc(doc)}
                        className="text-indigo-600 hover:text-indigo-900 mr-4"
                      >
                        Review
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Document Review Modal */}
      {selectedDoc && (
        <div className="fixed z-10 inset-0 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity" aria-hidden="true">
              <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
            </div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">
              &#8203;
            </span>
            <div className="inline-block align-bottom bg-white rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full sm:p-6">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">
                    Review Document: {selectedDoc.name}
                  </h3>
                  <button
                    type="button"
                    className="bg-white rounded-md text-gray-400 hover:text-gray-500 focus:outline-none"
                    onClick={() => {
                      setSelectedDoc(null);
                      setRejectionReason('');
                    }}
                  >
                    <span className="sr-only">Close</span>
                    <XCircle className="h-6 w-6" aria-hidden="true" />
                  </button>
                </div>
                <div className="mt-4 space-y-4">
                  <div className="border-t border-gray-200 pt-4">
                    <dl className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                      <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500">User</dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {selectedDoc.userName} ({selectedDoc.userEmail})
                        </dd>
                      </div>
                      <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500">Document Type</dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {getDocumentType(selectedDoc.type)}
                        </dd>
                      </div>
                      <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500">Uploaded</dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {new Date(selectedDoc.uploadedAt).toLocaleString()}
                        </dd>
                      </div>
                      <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500">Status</dt>
                        <dd className="mt-1">
                          {getStatusBadge(selectedDoc.status)}
                        </dd>
                      </div>
                      {selectedDoc.verifiedAt && (
                        <div className="sm:col-span-1">
                          <dt className="text-sm font-medium text-gray-500">
                            {selectedDoc.status === 'verified' ? 'Verified' : 'Rejected'} On
                          </dt>
                          <dd className="mt-1 text-sm text-gray-900">
                            {new Date(selectedDoc.verifiedAt).toLocaleString()}
                          </dd>
                        </div>
                      )}
                      {selectedDoc.verifiedBy && (
                        <div className="sm:col-span-1">
                          <dt className="text-sm font-medium text-gray-500">
                            {selectedDoc.status === 'verified' ? 'Verified' : 'Rejected'} By
                          </dt>
                          <dd className="mt-1 text-sm text-gray-900">
                            {selectedDoc.verifiedBy}
                          </dd>
                        </div>
                      )}
                      {selectedDoc.rejectionReason && (
                        <div className="sm:col-span-2">
                          <dt className="text-sm font-medium text-gray-500">Rejection Reason</dt>
                          <dd className="mt-1 text-sm text-gray-900">
                            {selectedDoc.rejectionReason}
                          </dd>
                        </div>
                      )}
                    </dl>
                  </div>
                  
                  {/* Document Preview Placeholder */}
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                    <FileText className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900">Document Preview</h3>
                    <p className="mt-1 text-sm text-gray-500">
                      In a real application, this would show the actual document
                    </p>
                  </div>
                  
                  {/* Verification Actions */}
                  {selectedDoc.status === 'pending' && (
                    <div className="mt-6">
                      <div className="mb-4">
                        <label htmlFor="rejectionReason" className="block text-sm font-medium text-gray-700">
                          Rejection Reason (if rejecting)
                        </label>
                        <div className="mt-1">
                          <input
                            type="text"
                            name="rejectionReason"
                            id="rejectionReason"
                            className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                            placeholder="Reason for rejection (required)"
                            value={rejectionReason}
                            onChange={(e) => setRejectionReason(e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="flex justify-end space-x-3">
                        <button
                          type="button"
                          className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                          onClick={() => setSelectedDoc(null)}
                          disabled={isProcessing}
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50"
                          onClick={() => handleReject()}
                          disabled={isProcessing || !rejectionReason.trim()}
                        >
                          {isProcessing ? 'Processing...' : 'Reject'}
                        </button>
                        <button
                          type="button"
                          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
                          onClick={() => handleVerify(selectedDoc.id)}
                          disabled={isProcessing}
                        >
                          {isProcessing ? 'Processing...' : 'Approve'}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VerifierDashboard;
