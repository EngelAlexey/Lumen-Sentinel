'use client';

import { useState, useEffect } from 'react';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { useRouter } from 'next/navigation';
import { CryptoService } from '../services/crypto.service';
import { SentinelApi } from '../services/sentinel.api';

export default function VaultPage() {
    const [loading, setLoading] = useState(true);
    const [masterPassword, setMasterPassword] = useState('');
    const [key, setKey] = useState<CryptoKey | null>(null);
    const [secret, setSecret] = useState('');
    const [items, setItems] = useState<any[]>([]);
    const router = useRouter();
    const supabase = createClientComponentClient();

    useEffect(() => {
        const checkUser = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (!session) {
                router.push('/login');
            } else {
                setLoading(false);
                fetchItems();
            }
        };
        checkUser();
    }, [router, supabase]);

    const fetchItems = async () => {
        const { data, error } = await supabase.from('vault_items').select('*').order('created_at', { ascending: false });
        if (data) setItems(data);
    };

    const unlockVault = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!masterPassword) return;

        try {
            // For MVP, we use a static salt (NOT SECURE for prod - should be stored per user)
            // In production, fetch user's salt from profile or generate and save one.
            const salt = new TextEncoder().encode('STATIC_SALT_FOR_MVP_ONLY');
            const derivedKey = await CryptoService.deriveKey(masterPassword, salt);
            setKey(derivedKey);
        } catch (err) {
            console.error('Key derivation failed', err);
        }
    };

    const saveSecret = async () => {
        if (!key || !secret) return;

        try {
            const { ciphertext, iv } = await CryptoService.encrypt(secret, key);
            const { data: { user } } = await supabase.auth.getUser();

            if (!user) return;

            const { error } = await supabase.from('vault_items').insert({
                user_id: user.id,
                title: 'Secret Note ' + new Date().toLocaleString(),
                encrypted_payload: ciphertext,
                iv: iv,
            });

            if (error) {
                alert('Error saving: ' + error.message);
            } else {
                setSecret('');
                fetchItems();
            }
        } catch (err) {
            console.error('Encryption failed', err);
        }
    };

    const decryptItem = async (item: any) => {
        if (!key) return;
        try {
            const decrypted = await CryptoService.decrypt(item.encrypted_payload, item.iv, key);
            alert('Decrypted Content:\n' + decrypted);
        } catch (err) {
            alert('Decryption failed! Wrong password?');
        }
    };

    if (loading) return <div className="p-8 text-center text-white">Loading Sentinel...</div>;

    if (!key) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-vault-bg text-vault-text">
                <div className="w-full max-w-md p-8 bg-vault-card rounded-lg shadow-xl border border-vault-primary/20">
                    <h1 className="text-2xl font-bold mb-6 text-vault-primary text-center">Unlock Vault</h1>
                    <form onSubmit={unlockVault} className="space-y-4">
                        <input
                            type="password"
                            placeholder="Enter Master Password"
                            className="w-full p-3 bg-slate-900 border border-slate-700 rounded text-white focus:border-vault-primary outline-none"
                            value={masterPassword}
                            onChange={(e) => setMasterPassword(e.target.value)}
                        />
                        <button
                            type="submit"
                            className="w-full py-3 bg-vault-primary text-slate-900 font-bold rounded hover:bg-emerald-400 transition-colors"
                        >
                            Unlock
                        </button>
                        <p className="text-xs text-center text-slate-500">
                            Your password never leaves this device.
                            <br />We derive encryption keys locally.
                        </p>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-vault-bg text-vault-text p-8">
            <div className="max-w-4xl mx-auto">
                <header className="flex justify-between items-center mb-10 border-b border-slate-700 pb-4">
                    <h1 className="text-3xl font-bold text-vault-primary tracking-wider">LUMEN SENTINEL <span className="text-xs px-2 py-1 bg-slate-800 rounded text-slate-400">UNLOCKED</span></h1>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={async () => {
                                try {
                                    const { data: { user } } = await supabase.auth.getUser();
                                    if (user) {
                                        await SentinelApi.sendHeartbeat(user.id);
                                        alert('Confirmed: You are alive. Timer reset.');
                                    }
                                } catch (e) {
                                    alert('Error sending heartbeat.');
                                }
                            }}
                            className="px-4 py-2 bg-blue-600 text-white text-sm font-bold rounded hover:bg-blue-500 transition-colors shadow-lg shadow-blue-500/20"
                        >
                            ❤️ I'm Alive
                        </button>
                        <button
                            onClick={() => { setKey(null); setMasterPassword(''); }}
                            className="text-sm text-slate-400 hover:text-white"
                        >
                            Lock Vault
                        </button>
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Add New Secret */}
                    <div className="bg-vault-card p-6 rounded-lg border border-slate-700">
                        <h2 className="text-xl font-semibold mb-4 text-white">Add New Secret</h2>
                        <textarea
                            className="w-full h-32 bg-slate-900 border border-slate-700 rounded p-3 text-white mb-4 focus:border-vault-primary outline-none"
                            placeholder="Type your sensitive information here..."
                            value={secret}
                            onChange={(e) => setSecret(e.target.value)}
                        ></textarea>
                        <button
                            onClick={saveSecret}
                            className="w-full py-2 bg-vault-warning text-slate-900 font-bold rounded hover:bg-amber-400 transition-colors"
                        >
                            Encrypt & Save
                        </button>
                    </div>

                    {/* List Secrets */}
                    <div className="bg-vault-card p-6 rounded-lg border border-slate-700">
                        <h2 className="text-xl font-semibold mb-4 text-white">Vault Items</h2>
                        <div className="space-y-3">
                            {items.length === 0 && <p className="text-slate-500 italic">No secrets found.</p>}
                            {items.map((item) => (
                                <div key={item.id} className="flex justify-between items-center p-3 bg-slate-900 rounded border border-slate-800 hover:border-slate-600 transition-colors">
                                    <div>
                                        <div className="font-medium text-slate-300">{item.title}</div>
                                        <div className="text-xs text-slate-500">{new Date(item.created_at).toLocaleDateString()}</div>
                                    </div>
                                    <button
                                        onClick={() => decryptItem(item)}
                                        className="px-3 py-1 text-xs bg-slate-800 text-vault-primary border border-vault-primary/30 rounded hover:bg-vault-primary hover:text-slate-900 transition-colors"
                                    >
                                        Decrypt
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
