import { useAuth } from '../hooks/useAuth';
import WalletDashboard from '../components/WalletDashboard';
import VerifierDashboard from '../components/VerifierDashboard';

export default function DashboardPage() {
  const { user } = useAuth();

  return user?.role === 'contractor' ? <WalletDashboard /> : <VerifierDashboard />;
}
