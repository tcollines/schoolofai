import React, { useState, useEffect } from 'react';
import { Plus, Search, Building2, Mail, Phone, MapPin, Handshake, Download, Loader2 } from 'lucide-react';
import { canvasToPdfBlob, safeFileName, saveBlob } from '../../lib/pdfDownload';
import { renderPartnerCertificate } from '../../lib/partnerCertificate';
import { supabaseClient } from '../../lib/supabaseClient';
import Pagination, { usePaged } from './Pagination';
import { DetailGrid, RecordRow } from './Compact';

interface Partner {
    id: string;
    name: string;
    type: string;
    logo: string;
    contact_name: string;
    contact_email: string;
    contact_phone: string;
    address: string;
    created_at: string;
}

const AdminPartners = () => {
    const [partners, setPartners] = useState<Partner[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [showAddModal, setShowAddModal] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    const [newPartner, setNewPartner] = useState<Partial<Partner>>({
        name: '',
        type: 'University',
        logo: '',
        contact_name: '',
        contact_email: '',
        contact_phone: '',
        address: ''
    });

    useEffect(() => {
        fetchPartners();
    }, []);

    const fetchPartners = async () => {
        setLoading(true);
        try {
            const { data, error } = await supabaseClient
                .from('partners')
                .select('*')
                .order('created_at', { ascending: false });
            
            if (error) {
                console.error("Error fetching partners", error);
            } else {
                setPartners(data || []);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSavePartner = async () => {
        if (!newPartner.name || !newPartner.type) return;
        setIsSaving(true);
        try {
            const { data, error } = await supabaseClient
                .from('partners')
                .insert([newPartner])
                .select()
                .single();
            
            if (error) throw error;
            
            if (data) {
                setPartners([data, ...partners]);
                setShowAddModal(false);
                setNewPartner({
                    name: '',
                    type: 'University',
                    logo: '',
                    contact_name: '',
                    contact_email: '',
                    contact_phone: '',
                    address: ''
                });
            }
        } catch (err) {
            console.error("Error saving partner", err);
        } finally {
            setIsSaving(false);
        }
    };

    const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setNewPartner({ ...newPartner, logo: reader.result as string });
            };
            reader.readAsDataURL(file);
        }
    };

    const [downloadingId, setDownloadingId] = useState<string | null>(null);
    // Saves the certificate as a PDF straight to the device, with no print window
    const handleDownloadCertificate = async (partner: Partner) => {
        if (downloadingId) return;
        setDownloadingId(partner.id);
        try {
            const canvas = await renderPartnerCertificate({ name: partner.name, type: partner.type, logo: partner.logo });
            saveBlob(await canvasToPdfBlob(canvas, true), `Welile-Partnership-Certificate-${safeFileName(partner.name)}.pdf`);
        } catch {
            alert('We could not prepare the certificate. Please try again.');
        } finally {
            setDownloadingId(null);
        }
    };

    const filteredPartners = partners.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
    const partnersPaged = usePaged(filteredPartners, { resetKey: searchTerm });

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="m-0 text-[28px] font-extrabold tracking-[-0.02em]">Partners</h1>
                    <p className="text-stone-500 dark:text-slate-400 mt-2">Manage University and Company course partners</p>
                </div>
                <button 
                    onClick={() => setShowAddModal(true)}
                    className="bg-brand text-white px-6 py-3 rounded-[14px] font-bold hover:bg-brand-mid shadow-lg shadow-violet-200 flex items-center gap-2"
                >
                    <Plus size={20} /> Add Partner
                </button>
            </div>

            <div className="bg-white dark:bg-night-2 p-6 rounded-[26px] mb-8">
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-stone-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search partners..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-stone-50 dark:bg-slate-800 border-none rounded-[14px] text-stone-900 dark:text-white outline-none focus:ring-2 focus:ring-brand"
                    />
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center p-12">
                    <Loader2 className="w-8 h-8 animate-spin text-violet-600" />
                </div>
            ) : (
                <div ref={partnersPaged.topRef}><div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {partnersPaged.rows.map(partner => (
                        <RecordRow
                            key={partner.id}
                            title={partner.name}
                            sub={partner.contact_name || 'No contact name'}
                            chip={<span className="shrink-0 inline-block px-2 py-0.5 bg-stone-100 dark:bg-slate-800 text-stone-600 dark:text-slate-300 text-xs font-bold rounded">{partner.type}</span>}
                            action={
                                <button
                                    type="button"
                                    onClick={() => void handleDownloadCertificate(partner)}
                                    aria-label="Download certificate"
                                    className="min-h-[44px] px-3 rounded-[12px] bg-stone-50 dark:bg-night-3 hover:bg-stone-100 text-stone-700 dark:text-slate-200 text-sm font-bold flex items-center gap-1.5"
                                >
                                    {downloadingId === partner.id ? <><Loader2 size={16} className="animate-spin" /> Preparing...</> : <><Download size={16} /> Certificate</>}
                                </button>
                            }
                            more={
                                <div className="space-y-3">
                                    {partner.logo && <img src={partner.logo} alt={partner.name} className="w-12 h-12 rounded-[14px] object-cover bg-stone-50 border border-stone-100" />}
                                    <DetailGrid cols={1} items={[
                                        { label: 'Contact person', value: partner.contact_name || 'No contact name' },
                                        { label: 'Email', value: partner.contact_email ? <a href={`mailto:${partner.contact_email}`} className="text-violet-600 hover:underline">{partner.contact_email}</a> : 'N/A' },
                                        { label: 'Phone', value: partner.contact_phone || 'N/A' },
                                        { label: 'Address', value: partner.address || 'N/A' },
                                    ]} />
                                </div>
                            }
                        />
                    ))}

                    {filteredPartners.length === 0 && (
                        <div className="col-span-full py-12 text-center text-stone-500">
                            <Handshake size={48} className="mx-auto mb-4 opacity-20" />
                            <p>No partners found. Add a new partner to get started.</p>
                        </div>
                    )}
                </div>
                <Pagination paged={partnersPaged} />
                </div>
            )}

            {showAddModal && (
                <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-night-2 rounded-[26px] w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
                        <div className="p-6 border-b border-stone-100 flex justify-between items-center bg-stone-50">
                            <h3 className="font-bold text-xl flex items-center gap-2">
                                <Handshake className="text-violet-600" /> Register New Partner
                            </h3>
                            <button onClick={() => setShowAddModal(false)} className="w-8 h-8 flex items-center justify-center rounded-full bg-stone-200 text-stone-600 hover:bg-stone-300">
                                <Plus className="rotate-45" size={20} />
                            </button>
                        </div>
                        <div className="p-8 overflow-y-auto">
                            <div className="space-y-6">
                                <div className="grid grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-bold text-stone-700 mb-2">Organisation Name *</label>
                                        <input
                                            type="text"
                                            value={newPartner.name}
                                            onChange={(e) => setNewPartner({...newPartner, name: e.target.value})}
                                            className="w-full px-4 py-3 bg-stone-50 border-none rounded-[14px] focus:ring-2 focus:ring-brand outline-none"
                                            placeholder="e.g. Makerere University"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-stone-700 mb-2">Type of Organisation *</label>
                                        <select
                                            value={newPartner.type}
                                            onChange={(e) => setNewPartner({...newPartner, type: e.target.value})}
                                            className="w-full px-4 py-3 bg-stone-50 border-none rounded-[14px] focus:ring-2 focus:ring-brand outline-none"
                                        >
                                            <option value="University">University</option>
                                            <option value="Company">Company</option>
                                            <option value="Non-Profit">Non-Profit</option>
                                        </select>
                                    </div>
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-bold text-stone-700 mb-2">Organisation Logo</label>
                                    <div className="flex items-center gap-4">
                                        {newPartner.logo && (
                                            <img src={newPartner.logo} alt="Preview" className="w-16 h-16 rounded-[14px] object-cover bg-stone-100 border border-stone-200" />
                                        )}
                                        <div className="flex-1 relative">
                                            <input 
                                                type="file" 
                                                accept="image/*" 
                                                onChange={handleLogoUpload}
                                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                            />
                                            <div className="w-full px-4 py-3 bg-stone-50 border-2 border-dashed border-stone-200 rounded-[14px] text-center text-stone-500 hover:bg-stone-100 transition-colors">
                                                Click to upload logo (PNG, JPG)
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="border-t border-stone-100 pt-6">
                                    <h4 className="font-bold text-stone-800 mb-4">Contact Information</h4>
                                    <div className="grid grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-bold text-stone-700 mb-2">Responsible Person's Name</label>
                                            <input
                                                type="text"
                                                value={newPartner.contact_name}
                                                onChange={(e) => setNewPartner({...newPartner, contact_name: e.target.value})}
                                                className="w-full px-4 py-3 bg-stone-50 border-none rounded-[14px] focus:ring-2 focus:ring-brand outline-none"
                                                placeholder="e.g. Dr. Jane Doe"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-stone-700 mb-2">Email Address</label>
                                            <input
                                                type="email"
                                                value={newPartner.contact_email}
                                                onChange={(e) => setNewPartner({...newPartner, contact_email: e.target.value})}
                                                className="w-full px-4 py-3 bg-stone-50 border-none rounded-[14px] focus:ring-2 focus:ring-brand outline-none"
                                                placeholder="jane@university.edu"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-stone-700 mb-2">Contact Number</label>
                                            <input
                                                type="tel"
                                                value={newPartner.contact_phone}
                                                onChange={(e) => setNewPartner({...newPartner, contact_phone: e.target.value})}
                                                className="w-full px-4 py-3 bg-stone-50 border-none rounded-[14px] focus:ring-2 focus:ring-brand outline-none"
                                                placeholder="+256 700 000000"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-stone-700 mb-2">Organisation Address</label>
                                            <input
                                                type="text"
                                                value={newPartner.address}
                                                onChange={(e) => setNewPartner({...newPartner, address: e.target.value})}
                                                className="w-full px-4 py-3 bg-stone-50 border-none rounded-[14px] focus:ring-2 focus:ring-brand outline-none"
                                                placeholder="Plot 1, University Road..."
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="p-6 border-t border-stone-100 bg-stone-50 flex justify-end gap-3">
                            <button onClick={() => setShowAddModal(false)} className="px-6 py-2.5 rounded-[14px] font-bold text-stone-600 hover:bg-stone-200">
                                Cancel
                            </button>
                            <button 
                                onClick={handleSavePartner} 
                                disabled={isSaving || !newPartner.name}
                                className="px-6 py-2.5 rounded-[14px] font-bold bg-brand text-white hover:bg-brand-mid disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                            >
                                {isSaving && <Loader2 size={16} className="animate-spin" />}
                                {isSaving ? 'Saving...' : 'Register Partner'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminPartners;
