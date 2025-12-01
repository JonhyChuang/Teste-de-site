import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { BookingForm } from './components/BookingForm';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-dark-900 text-gray-100 font-sans">
      <Header />
      <main>
        <Hero />
        <Services />
        {/* Section divider with sleek line */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-dark-700 to-transparent"></div>
        
        {/* Simple About Section */}
        <section id="about" className="py-24 bg-dark-950">
            <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
                <div className="md:w-1/2">
                    <img 
                        src="https://picsum.photos/id/338/800/600?grayscale" 
                        alt="Interior da Barbearia" 
                        className="rounded-lg shadow-2xl shadow-gold-500/5 grayscale hover:grayscale-0 transition-all duration-700"
                    />
                </div>
                <div className="md:w-1/2">
                    <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6">
                        Tradição e <br /><span className="text-gold-500">Tecnologia</span>
                    </h2>
                    <p className="text-gray-400 text-lg leading-relaxed mb-6">
                        A Alfa 2.0 não é apenas uma barbearia, é um clube de estética masculina. Unimos a técnica clássica de navalha com diagnósticos capilares avançados e produtos de alta performance.
                    </p>
                    <p className="text-gray-400 text-lg leading-relaxed">
                        Nosso ambiente foi desenhado para você relaxar, tomar uma cerveja artesanal e sair renovado.
                    </p>
                </div>
            </div>
        </section>

        <BookingForm />
      </main>
      <Footer />
    </div>
  );
};

export default App;
