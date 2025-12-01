import React from 'react';
import { Instagram, Facebook, Twitter, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-dark-950 border-t border-dark-800 pt-16 pb-8">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="md:col-span-1">
                        <div className="text-2xl font-serif font-bold tracking-tighter text-white mb-6">
                            ALFA <span className="text-gold-500">2.0</span>
                        </div>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            Elevando o padrão de cuidados masculinos. Tecnologia, estilo e tradição em um único lugar.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Links Rápidos</h4>
                        <ul className="space-y-3 text-sm text-gray-500">
                            <li><a href="#home" className="hover:text-gold-500 transition-colors">Início</a></li>
                            <li><a href="#services" className="hover:text-gold-500 transition-colors">Serviços</a></li>
                            <li><a href="#about" className="hover:text-gold-500 transition-colors">Sobre Nós</a></li>
                            <li><a href="#booking" className="hover:text-gold-500 transition-colors">Agendamento</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Localização</h4>
                        <ul className="space-y-3 text-sm text-gray-500">
                            <li className="flex items-start gap-2">
                                <MapPin className="w-4 h-4 mt-0.5 text-gold-500" />
                                <span>Av. Paulista, 1000<br />São Paulo - SP</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Siga-nos</h4>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center text-gray-400 hover:bg-gold-500 hover:text-black transition-all">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center text-gray-400 hover:bg-gold-500 hover:text-black transition-all">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-dark-800 flex items-center justify-center text-gray-400 hover:bg-gold-500 hover:text-black transition-all">
                                <Twitter className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-dark-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-600 text-sm">© 2024 Alfa 2.0 Barbearia. Todos os direitos reservados.</p>
                    <p className="text-gray-700 text-xs">Desenvolvido para demonstração.</p>
                </div>
            </div>
        </footer>
    );
};
