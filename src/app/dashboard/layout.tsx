'use client';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const [authorized, setAuthorized] = useState(false);

    useEffect(() => {
       
        const token = localStorage.getItem('token');
        if (!token) {
            router.push('/login');
        } else {
            setAuthorized(true);
        }
    }, [router]);

 
    if (!authorized) {
        return null;
    }

    return (
        <div className="p-6">
            <header className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">App</h1>
                <Button 
                    variant="destructive" 
                    onClick={() => {
                        localStorage.removeItem('token');
                        router.push('/login');
                    }}
                >
                    Logout
                </Button>
            </header>
            {children}
        </div>
    );
}