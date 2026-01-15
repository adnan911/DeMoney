import { useNavigate } from 'react-router-dom';
import { RecipientForm } from '../components/RecipientForm';
import { usePayroll } from '../context/PayrollContext';
import { ArrowLeft } from 'lucide-react';

export default function PayrollForm() {
    const navigate = useNavigate();
    const { addRecipient } = usePayroll();

    const handleAdd = (data: { name: string; address: string; amount: string }) => {
        addRecipient(data);
    };

    return (
        <div className="min-h-screen bg-background">
            <header className="border-b bg-card">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <button
                        onClick={() => navigate('/')}
                        className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Back
                    </button>
                    <h1 className="text-xl font-bold tracking-tight">New Payroll</h1>
                    <button
                        onClick={() => navigate('/list')}
                        className="inline-flex items-center bg-primary text-primary-foreground hover:bg-primary/90 font-medium py-2 px-4 rounded-md text-sm transition-colors"
                    >
                        View List
                    </button>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8">
                <RecipientForm onAdd={handleAdd} />
            </main>
        </div>
    );
}
