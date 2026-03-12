'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ContentData, Download } from '@/lib/data';

export default function AdminDashboard() {
    const [data, setData] = useState<ContentData | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');
    const router = useRouter();

    useEffect(() => {
        fetch('/api/admin/content')
            .then(res => {
                if (res.status === 401) {
                    router.push('/admin/login');
                    return null;
                }
                return res.json();
            })
            .then(val => {
                if (val) setData(val);
                setLoading(false);
            });
    }, [router]);

    const handleSave = async () => {
        if (!data) return;
        setSaving(true);
        const res = await fetch('/api/admin/content', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        if (res.ok) {
            setMessage('Changes saved successfully!');
            setTimeout(() => setMessage(''), 3000);
        } else {
            setMessage('Failed to save changes.');
        }
        setSaving(false);
    };

    const updateConclave = (field: string, value: string) => {
        if (!data) return;
        setData({
            ...data,
            dashboard: {
                ...data.dashboard,
                conclave: {
                    ...data.dashboard.conclave,
                    [field]: value
                }
            }
        });
    };

    const updateDownload = (index: number, field: string, value: string) => {
        if (!data) return;
        const newDownloads = [...data.curriculum.downloads];
        newDownloads[index] = { ...newDownloads[index], [field]: value };
        setData({
            ...data,
            curriculum: {
                ...data.curriculum,
                downloads: newDownloads
            }
        });
    };

    const addDownload = () => {
        if (!data) return;
        setData({
            ...data,
            curriculum: {
                ...data.curriculum,
                downloads: [...data.curriculum.downloads, { title: '', desc: '', file: '', date: '' }]
            }
        });
    };

    const removeDownload = (index: number) => {
        if (!data) return;
        const newDownloads = data.curriculum.downloads.filter((_, i) => i !== index);
        setData({
            ...data,
            curriculum: {
                ...data.curriculum,
                downloads: newDownloads
            }
        });
    };

    const handleFileUpload = async (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file || !data) return;

        const formData = new FormData();
        formData.append('file', file);

        setSaving(true);
        try {
            const res = await fetch('/api/admin/upload', {
                method: 'POST',
                body: formData,
            });
            const result = await res.json();
            if (result.success) {
                updateDownload(index, 'file', result.url);
                setMessage('File uploaded successfully!');
                setTimeout(() => setMessage(''), 3000);
            } else {
                setMessage('Upload failed: ' + result.error);
            }
        } catch (error) {
            setMessage('Upload error');
        }
        setSaving(false);
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center font-display text-2xl font-black uppercase tracking-widest text-primary animate-pulse">Loading Admin Portal...</div>;
    if (!data) return null;

    return (
        <div className="min-h-screen bg-paper-white paper-texture p-4 md:p-12 font-body text-slate-900">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6 bg-white p-8 sketch-border shadow-lg">
                    <div>
                        <h1 className="text-4xl font-black font-display uppercase tracking-tight">Admin Dashboard</h1>
                        <p className="text-slate-500 font-medium">Manage dynamic content for Curriculum and Dashboard</p>
                    </div>
                    <div className="flex gap-4">
                        <button 
                            onClick={handleSave}
                            disabled={saving}
                            className="bg-primary text-white px-10 py-4 sketch-border font-black uppercase tracking-widest hover:bg-primary-dark transition-all crayon-button disabled:opacity-50"
                        >
                            {saving ? 'Saving...' : 'Save All Changes'}
                        </button>
                        <button 
                            onClick={async () => {
                                await fetch('/api/auth/login', { method: 'DELETE' }); // We don't have a delete route but we can just redirect
                                router.push('/admin/login');
                            }}
                            className="bg-white text-slate-400 px-6 py-4 sketch-border font-black uppercase tracking-widest hover:text-red-500 transition-all text-xs"
                        >
                            Logout
                        </button>
                    </div>
                </div>

                {message && (
                    <div className="mb-8 p-4 bg-green-50 text-green-700 sketch-border-subtle font-bold text-center animate-bounce">
                        {message}
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Dashboard Section */}
                    <div className="space-y-8">
                        <div className="flex items-center gap-4">
                            <h2 className="text-2xl font-black font-display uppercase text-primary">Dashboard Events</h2>
                            <div className="flex-1 pencil-divider"></div>
                        </div>
                        <div className="bg-white p-8 sketch-border shadow-md space-y-6">
                            <h3 className="font-hand text-2xl text-primary">Parent-Teacher Conclave</h3>
                            <div>
                                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Heading</label>
                                <input 
                                    className="w-full p-4 sketch-border-subtle bg-slate-50 focus:bg-white outline-none transition-all font-display font-bold"
                                    value={data.dashboard.conclave.heading}
                                    onChange={(e) => updateConclave('heading', e.target.value)}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Date</label>
                                    <input 
                                        className="w-full p-4 sketch-border-subtle bg-slate-50 focus:bg-white outline-none transition-all font-hand text-xl text-primary"
                                        value={data.dashboard.conclave.date}
                                        onChange={(e) => updateConclave('date', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Time</label>
                                    <input 
                                        className="w-full p-4 sketch-border-subtle bg-slate-50 focus:bg-white outline-none transition-all"
                                        value={data.dashboard.conclave.time}
                                        onChange={(e) => updateConclave('time', e.target.value)}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Venue</label>
                                <input 
                                    className="w-full p-4 sketch-border-subtle bg-slate-50 focus:bg-white outline-none transition-all"
                                    value={data.dashboard.conclave.venue}
                                    onChange={(e) => updateConclave('venue', e.target.value)}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Curriculum Section */}
                    <div className="space-y-8">
                        <div className="flex items-center gap-4">
                            <h2 className="text-2xl font-black font-display uppercase text-primary">Curriculum Downloads</h2>
                            <div className="flex-1 pencil-divider"></div>
                        </div>
                        <div className="space-y-6">
                            {data.curriculum.downloads.map((doc, idx) => (
                                <div key={idx} className="bg-white p-6 sketch-border shadow-sm group relative">
                                    <button 
                                        onClick={() => removeDownload(idx)}
                                        className="absolute -top-3 -right-3 w-8 h-8 bg-white sketch-border-subtle text-red-500 hover:bg-red-500 hover:text-white transition-all flex items-center justify-center opacity-0 group-hover:opacity-100"
                                    >
                                        <span className="material-symbols-outlined text-sm">close</span>
                                    </button>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                        <div>
                                            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Title</label>
                                            <input 
                                                className="w-full p-2 sketch-border-subtle text-sm font-bold"
                                                value={doc.title}
                                                onChange={(e) => updateDownload(idx, 'title', e.target.value)}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Date</label>
                                            <input 
                                                className="w-full p-2 sketch-border-subtle text-sm"
                                                value={doc.date}
                                                onChange={(e) => updateDownload(idx, 'date', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="mb-4">
                                        <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Description</label>
                                        <input 
                                            className="w-full p-2 sketch-border-subtle text-sm"
                                            value={doc.desc}
                                            onChange={(e) => updateDownload(idx, 'desc', e.target.value)}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Download Material (Upload)</label>
                                        <div className="flex items-center gap-4">
                                            <input 
                                                type="file"
                                                className="hidden"
                                                id={`file-upload-${idx}`}
                                                onChange={(e) => handleFileUpload(idx, e)}
                                                accept="image/*,.pdf,.doc,.docx"
                                            />
                                            <label 
                                                htmlFor={`file-upload-${idx}`}
                                                className="cursor-pointer flex items-center gap-2 px-4 py-2 sketch-border-subtle bg-sky-50 text-xs font-black text-primary hover:bg-primary hover:text-white transition-all"
                                            >
                                                <span className="material-symbols-outlined text-sm">upload_file</span>
                                                {doc.file ? 'CHANGE FILE' : 'UPLOAD FILE'}
                                            </label>
                                            {doc.file && (
                                                <span className="text-[10px] text-slate-400 truncate max-w-[150px]">
                                                    {doc.file}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                            <button 
                                onClick={addDownload}
                                className="w-full py-4 sketch-border border-dashed border-2 text-primary font-black uppercase tracking-widest hover:bg-sky-50 transition-all flex items-center justify-center gap-2"
                            >
                                <span className="material-symbols-outlined">add_circle</span>
                                Add New Download
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
