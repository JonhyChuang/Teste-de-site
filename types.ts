export interface ServiceItem {
    id: string;
    title: string;
    description: string;
    price: string;
    icon: string;
}

export interface AIAnalysisResponse {
    suggestion: string;
    estimatedDuration: number;
    complexity: 'Baixa' | 'Média' | 'Alta';
    recommendedService: string;
}

export interface BookingFormData {
    name: string;
    phone: string;
    date: string;
    time: string;
    notes: string;
}
