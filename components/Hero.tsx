import React from 'react';
import { ChevronRight } from 'lucide-react';

export const Hero: React.FC = () => {
    return (
        <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://picsum.photos/id/1005/1920/1080?grayscale" 
                    alt="Barber Background" 
                    className="w-full h-full object-cover opacity-30"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10 text-center">
                <span className="inline-block py-1 px-3 rounded-full bg-dark-800 border border-dark-700 text-gold-500 text-xs font-bold tracking-widest uppercase mb-6 animate-pulse">
                    Nova Era da Barbearia
                </span>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 leading-tight">
                    ESTILO <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600">REDEFINIDO</span>
                </h1>
                <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light">
                    Mais que um corte, uma atualização do seu visual. Experimente o padrão Alfa 2.0 de excelência e tecnologia.
                </p>
                
                <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
                    <a 
                        href="#booking" 
                        className="group relative px-8 py-4 bg-gold-500 hover:bg-gold-400 text-black font-bold rounded-lg transition-all duration-300 flex items-center gap-2"
                    >
                        Agendar Horário
                        <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </a>
                    <a 
                        href="#services" 
                        className="px-8 py-4 border border-dark-700 hover:border-gold-500 hover:text-gold-500 text-white font-medium rounded-lg transition-all duration-300 bg-dark-800/50 backdrop-blur-sm"
                    >
                        Nossos Serviços
                    </a>
                </div>
            </div>
        </section>
    );
};
