import React from 'react';
import { Scissors, Zap, Crown, User } from 'lucide-react';
import { ServiceItem } from '../types';

const services: ServiceItem[] = [
    {
        id: '1',
        title: 'Corte Signature',
        description: 'Diagnóstico capilar, lavagem especial, corte de precisão e finalização com produtos premium.',
        price: 'R$ 80,00',
        icon: 'scissors'
    },
    {
        id: '2',
        title: 'Barba Terapia',
        description: 'Toalha quente, óleos essenciais, massagem facial e alinhamento perfeito dos fios.',
        price: 'R$ 60,00',
        icon: 'user'
    },
    {
        id: '3',
        title: 'Combo Alfa 2.0',
        description: 'A experiência completa: Corte Signature + Barba Terapia + Bebida cortesia.',
        price: 'R$ 130,00',
        icon: 'crown'
    },
    {
        id: '4',
        title: 'Camuflagem de Grisalhos',
        description: 'Tonalização sutil para um visual mais jovem e natural sem parecer pintado.',
        price: 'R$ 50,00',
        icon: 'zap'
    }
];

const getIcon = (iconName: string) => {
    switch (iconName) {
        case 'scissors': return <Scissors className="w-8 h-8 text-gold-500" />;
        case 'user': return <User className="w-8 h-8 text-gold-500" />;
        case 'crown': return <Crown className="w-8 h-8 text-gold-500" />;
        case 'zap': return <Zap className="w-8 h-8 text-gold-500" />;
        default: return <Scissors className="w-8 h-8 text-gold-500" />;
    }
};

export const Services: React.FC = () => {
    return (
        <section id="services" className="py-24 bg-dark-800">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4">Serviços Premium</h2>
                    <div className="w-20 h-1 bg-gold-500 mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service) => (
                        <div key={service.id} className="group p-8 bg-dark-900 border border-dark-700 hover:border-gold-500/50 rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-gold-500/10 hover:-translate-y-2">
                            <div className="mb-6 p-4 bg-dark-800 rounded-full inline-block group-hover:bg-gold-500/10 transition-colors">
                                {getIcon(service.icon)}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                            <p className="text-gray-400 text-sm mb-6 leading-relaxed">{service.description}</p>
                            <div className="flex items-center justify-between mt-auto">
                                <span className="text-gold-500 font-bold text-lg">{service.price}</span>
                                <button className="text-xs uppercase tracking-widest text-gray-500 hover:text-white transition-colors">Detalhes</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
