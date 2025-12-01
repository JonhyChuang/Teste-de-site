import React, { useState } from 'react';
import { Calendar, Clock, User, Phone, Sparkles, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { BookingFormData, AIAnalysisResponse } from '../types';
import { analyzeBookingStyle } from '../services/geminiService';

export const BookingForm: React.FC = () => {
    const [formData, setFormData] = useState<BookingFormData>({
        name: '',
        phone: '',
        date: '',
        time: '',
        notes: ''
    });

    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [aiResult, setAiResult] = useState<AIAnalysisResponse | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleAIAnalysis = async () => {
        if (!formData.notes || formData.notes.length < 5) {
            alert("Por favor, descreva o estilo desejado para que a IA possa analisar.");
            return;
        }

        setIsAnalyzing(true);
        try {
            const result = await analyzeBookingStyle(formData.notes);
            setAiResult(result);
        } catch (error) {
            console.error(error);
        } finally {
            setIsAnalyzing(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        setIsSubmitting(false);
        setIsSuccess(true);
        setFormData({ name: '', phone: '', date: '', time: '', notes: '' });
        setAiResult(null);
    };

    if (isSuccess) {
        return (
            <div className="bg-dark-900 p-8 md:p-12 rounded-2xl border border-gold-500/30 text-center max-w-2xl mx-auto shadow-2xl">
                <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
                <h3 className="text-3xl font-serif font-bold text-white mb-4">Agendamento Confirmado!</h3>
                <p className="text-gray-400 mb-8">Recebemos sua solicitação. Em breve enviaremos uma confirmação via WhatsApp.</p>
                <button 
                    onClick={() => setIsSuccess(false)}
                    className="px-8 py-3 bg-dark-800 hover:bg-dark-700 text-white rounded-lg transition-colors border border-dark-600"
                >
                    Novo Agendamento
                </button>
            </div>
        );
    }

    return (
        <section id="booking" className="py-24 bg-dark-900 relative">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-12 items-start">
                    
                    {/* Intro / Contact Info */}
                    <div className="lg:w-1/3">
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
                            Agende sua <br />
                            <span className="text-gold-500">Transformação</span>
                        </h2>
                        <p className="text-gray-400 mb-8 leading-relaxed">
                            Utilize nosso formulário inteligente para garantir seu horário. Descreva o que deseja e nossa IA sugerirá o melhor serviço.
                        </p>
                        
                        <div className="space-y-6">
                            <div className="flex items-center gap-4 text-gray-300">
                                <div className="w-12 h-12 bg-dark-800 rounded-lg flex items-center justify-center text-gold-500">
                                    <Clock />
                                </div>
                                <div>
                                    <p className="font-bold text-white">Horário de Funcionamento</p>
                                    <p className="text-sm">Seg - Sáb: 09:00 - 20:00</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 text-gray-300">
                                <div className="w-12 h-12 bg-dark-800 rounded-lg flex items-center justify-center text-gold-500">
                                    <Phone />
                                </div>
                                <div>
                                    <p className="font-bold text-white">Contato</p>
                                    <p className="text-sm">(11) 99999-9999</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="lg:w-2/3 w-full bg-dark-800 p-8 md:p-10 rounded-2xl border border-dark-700 shadow-xl">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-400 flex items-center gap-2">
                                        <User className="w-4 h-4" /> Nome Completo
                                    </label>
                                    <input 
                                        type="text" 
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        className="w-full bg-dark-900 border border-dark-600 rounded-lg p-3 text-white focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all"
                                        placeholder="Seu nome"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-400 flex items-center gap-2">
                                        <Phone className="w-4 h-4" /> Telefone (WhatsApp)
                                    </label>
                                    <input 
                                        type="tel" 
                                        name="phone"
                                        required
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        className="w-full bg-dark-900 border border-dark-600 rounded-lg p-3 text-white focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all"
                                        placeholder="(00) 00000-0000"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-400 flex items-center gap-2">
                                        <Calendar className="w-4 h-4" /> Data Preferida
                                    </label>
                                    <input 
                                        type="date" 
                                        name="date"
                                        required
                                        value={formData.date}
                                        onChange={handleInputChange}
                                        className="w-full bg-dark-900 border border-dark-600 rounded-lg p-3 text-white focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all [color-scheme:dark]"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-400 flex items-center gap-2">
                                        <Clock className="w-4 h-4" /> Horário
                                    </label>
                                    <input 
                                        type="time" 
                                        name="time"
                                        required
                                        value={formData.time}
                                        onChange={handleInputChange}
                                        className="w-full bg-dark-900 border border-dark-600 rounded-lg p-3 text-white focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all [color-scheme:dark]"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-400 flex items-center justify-between">
                                    <span className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-gold-500" /> Detalhes do Estilo</span>
                                    <span className="text-xs text-gray-500">Descreva o que você quer</span>
                                </label>
                                <textarea 
                                    name="notes"
                                    rows={3}
                                    value={formData.notes}
                                    onChange={handleInputChange}
                                    className="w-full bg-dark-900 border border-dark-600 rounded-lg p-3 text-white focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all resize-none"
                                    placeholder="Ex: Quero um corte degradê na zero, com o topo mais alto e barba desenhada..."
                                ></textarea>
                                
                                <button
                                    type="button"
                                    onClick={handleAIAnalysis}
                                    disabled={isAnalyzing || !formData.notes}
                                    className="text-xs flex items-center gap-2 text-gold-500 hover:text-gold-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-semibold"
                                >
                                    {isAnalyzing ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                                    Consultar Assistente IA sobre este estilo
                                </button>
                            </div>

                            {/* AI Result Card */}
                            {aiResult && (
                                <div className="bg-dark-900/50 border border-gold-500/20 rounded-lg p-4 animate-fade-in">
                                    <div className="flex items-start gap-3">
                                        <div className="mt-1 bg-gold-500/10 p-1.5 rounded-full">
                                            <Sparkles className="w-4 h-4 text-gold-500" />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-bold text-white mb-1">Análise do Especialista Virtual</h4>
                                            <p className="text-sm text-gray-300 mb-2">{aiResult.suggestion}</p>
                                            <div className="flex flex-wrap gap-2 text-xs">
                                                <span className="bg-dark-800 text-gray-300 px-2 py-1 rounded border border-dark-700">
                                                    Recomendação: <span className="text-white font-semibold">{aiResult.recommendedService}</span>
                                                </span>
                                                <span className="bg-dark-800 text-gray-300 px-2 py-1 rounded border border-dark-700">
                                                    Tempo: <span className="text-white font-semibold">{aiResult.estimatedDuration} min</span>
                                                </span>
                                                <span className="bg-dark-800 text-gray-300 px-2 py-1 rounded border border-dark-700">
                                                    Complexidade: <span className="text-white font-semibold">{aiResult.complexity}</span>
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <button 
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-4 bg-gold-500 hover:bg-gold-400 text-black font-bold text-lg rounded-lg transition-all duration-300 shadow-lg shadow-gold-500/10 disabled:opacity-70 disabled:cursor-not-allowed mt-4"
                            >
                                {isSubmitting ? 'Processando...' : 'Confirmar Agendamento'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};
