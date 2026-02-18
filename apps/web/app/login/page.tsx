'use client';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Login() {
    const [email, setEmail] = useState('');
    const [view, setView] = useState('sign-in');
    const router = useRouter();
    const supabase = createClientComponentClient();

    const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        await supabase.auth.signInWithOtp({
            email,
            options: {
                emailRedirectTo: `${location.origin}/auth/callback`,
            },
        });
        setView('check-email');
    };

    const handleSignOut = async () => {
        await supabase.auth.signOut();
        router.refresh();
    };

    if (view === 'check-email') {
        return (
            <div className="flex min-h-screen items-center justify-center bg-academy-bg dark:bg-vault-bg">
                <div className="w-full max-w-md p-8 bg-white dark:bg-vault-card rounded-lg shadow-lg text-center">
                    <h1 className="text-2xl font-bold mb-4 text-academy-primary dark:text-vault-primary">Check your email</h1>
                    <p className="text-gray-600 dark:text-gray-300">We've sent you a magic link to log in.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-academy-bg dark:bg-vault-bg transition-colors duration-500">
            <div className="w-full max-w-md p-8 bg-white dark:bg-vault-card rounded-lg shadow-xl">
                <h2 className="text-3xl font-bold text-center mb-8 text-academy-secondary dark:text-vault-primary">
                    Lumen Sentinel
                </h2>
                <form onSubmit={handleSignIn} className="space-y-6">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                            Email address
                        </label>
                        <input
                            name="email"
                            onChange={(e) => setEmail(e.target.value)}
                            value={email}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white p-3"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-academy-primary hover:bg-sky-600 dark:bg-vault-primary dark:hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                    >
                        Send Magic Link
                    </button>
                </form>
            </div>
        </div>
    );
}
