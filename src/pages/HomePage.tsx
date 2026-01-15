import { Link } from 'react-router-dom';

export default function HomePage() {
    return (
        <div className="min-h-screen bg-background flex items-center justify-center">
            <div className="max-w-md w-full space-y-8 p-8">
                <div className="text-center">
                    <h1 className="text-4xl font-bold tracking-tight text-foreground">
                        Payroll Splitter
                    </h1>
                    <p className="mt-4 text-lg text-muted-foreground">
                        Batch payments on Tempo Blockchain
                    </p>
                </div>

                <div className="space-y-4">
                    <Link
                        to="/new"
                        className="block w-full bg-primary text-primary-foreground hover:bg-primary/90 font-medium py-3 px-4 rounded-md text-center transition-colors"
                    >
                        Create Payroll
                    </Link>

                    <Link
                        to="/list"
                        className="block w-full border border-input bg-background hover:bg-accent hover:text-accent-foreground font-medium py-3 px-4 rounded-md text-center transition-colors"
                    >
                        View Payrolls
                    </Link>
                </div>
            </div>
        </div>
    );
}
