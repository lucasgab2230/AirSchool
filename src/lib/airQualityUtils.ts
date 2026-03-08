export const AQI_LEVELS: Record<number, { level: string; color: string; bgColor: string; title: string; description: string }> = {
  1: {
    level: "bom",
    color: "text-green-600",
    bgColor: "bg-green-50",
    title: "Bom",
    description: "A qualidade do ar é satisfatória e a poluição do ar representa pouco ou nenhum risco.",
  },
  2: {
    level: "moderado",
    color: "text-yellow-600",
    bgColor: "bg-yellow-50",
    title: "Moderado",
    description: "A qualidade do ar é aceitável. No entanto, para alguns poluentes, pode haver preocupações moderadas para um pequeno número de pessoas.",
  },
  3: {
    level: "ruim",
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    title: "Ruim",
    description: "Todos podem começar a sentir efeitos na saúde; membros de grupos sensíveis podem sofrer efeitos mais graves.",
  },
  4: {
    level: "muito-ruim",
    color: "text-red-600",
    bgColor: "bg-red-50",
    title: "Muito Ruim",
    description: "Advertência de efeitos na saúde: todos podem sofrer efeitos mais graves na saúde.",
  },
  5: {
    level: "perigoso",
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    title: "Perigoso",
    description: "Alerta de saúde: todos podem sofrer efeitos mais graves na saúde.",
  },
};

export const HEALTH_RECOMMENDATIONS: Record<string, import("@/types/airQuality").HealthRecommendation> = {
  bom: {
    level: "bom",
    color: "text-green-700",
    bgColor: "bg-gradient-to-br from-green-50 to-green-100",
    icon: "✅",
    title: "É seguro sair!",
    description: "A qualidade do ar está excelente para atividades ao ar livre.",
    recommendation: "Aproveite para fazer exercícios ao ar livre, caminhar e brincar. O ar está limpo e saudável!",
    canGoOutside: true,
    atRiskGroups: "Todos os grupos podem realizar atividades normais.",
  },
  moderado: {
    level: "moderado",
    color: "text-yellow-700",
    bgColor: "bg-gradient-to-br from-yellow-50 to-yellow-100",
    icon: "⚠️",
    title: "Cuidado moderado",
    description: "A qualidade do ar é aceitável, mas grupos sensíveis devem ter atenção.",
    recommendation: "Pessoas sensíveis (crianças, idosos, gestantes e pessoas com doenças respiratórias) devem limitar atividades intensas ao ar livre.",
    canGoOutside: true,
    atRiskGroups: "Grupos sensíveis devem reduzir atividades prolongadas ao ar livre.",
  },
  ruim: {
    level: "ruim",
    color: "text-orange-700",
    bgColor: "bg-gradient-to-br from-orange-50 to-orange-100",
    icon: "🔶",
    title: "Não recomendado sair",
    description: "A qualidade do ar pode afetar a saúde de todos.",
    recommendation: "Evite atividades ao ar livre. Se precisar sair, use máscara e limite o tempo de exposição. Mantenha janelas fechadas.",
    canGoOutside: false,
    atRiskGroups: "Grupos sensíveis NÃO devem realizar atividades ao ar livre.",
  },
  "muito-ruim": {
    level: "muito-ruim",
    color: "text-red-700",
    bgColor: "bg-gradient-to-br from-red-50 to-red-100",
    icon: "🚫",
    title: "Perigo - Não saia!",
    description: "A qualidade do ar está muito ruim e pode causar problemas de saúde graves.",
    recommendation: "FIQUE EM CASA! Evite qualquer atividade ao ar livre. Use purificador de ar se disponível. Mantenha janelas e portas bem fechadas.",
    canGoOutside: false,
    atRiskGroups: "TODOS devem evitar sair. Risco grave para saúde.",
  },
  perigoso: {
    level: "perigoso",
    color: "text-purple-700",
    bgColor: "bg-gradient-to-br from-purple-50 to-purple-100",
    icon: "☠️",
    title: "ALERTA MÁXIMO!",
    description: "A qualidade do ar está em nível de emergência!",
    recommendation: "EMERGÊNCIA! NÃO SAIAM DE CASA! Procure ambientes com ar filtrado. Se precisar sair, use máscara P100/N95 e limite ao máximo o tempo de exposição.",
    canGoOutside: false,
    atRiskGroups: "TODOS CORREM RISCO GRAVE. FIQUEM EM CASA!",
  },
};

export const PARANA_CITIES = [
  { name: "Guarapuava", lat: -25.395, lon: -51.457 },
  { name: "Palmas", lat: -26.484, lon: -51.989 },
  { name: "Ponta Grossa", lat: -25.094, lon: -50.163 },
  { name: "União da Vitória", lat: -26.228, lon: -51.087 },
  { name: "Irati", lat: -25.467, lon: -50.649 },
  { name: "Curitiba", lat: -25.429, lon: -49.267 },
  { name: "São José dos Pinhais", lat: -25.534, lon: -49.207 },
  { name: "Pinhais", lat: -25.418, lon: -49.19 },
  { name: "Piraquara", lat: -25.443, lon: -49.064 },
  { name: "Colombo", lat: -25.282, lon: -49.226 },
  { name: "Campo Largo", lat: -25.459, lon: -49.529 },
  { name: "Araucária", lat: -25.593, lon: -49.412 },
  { name: "Londrina", lat: -23.305, lon: -51.163 },
  { name: "Maringá", lat: -23.427, lon: -51.937 },
  { name: "Cascavel", lat: -24.955, lon: -53.455 },
  { name: "Foz do Iguaçu", lat: -25.547, lon: -54.588 },
  { name: "Paranaguá", lat: -25.517, lon: -48.508 },
  { name: "Apucarana", lat: -23.554, lon: -51.464 },
  { name: "Toledo", lat: -24.714, lon: -53.743 },
  { name: "Palotina", lat: -24.278, lon: -53.847 },
  { name: "Clevelândia", lat: -26.167, lon: -52.38 },
  { name: "Inácio Martins", lat: -25.756, lon: -51.994 },
  { name: "Reserva", lat: -24.658, lon: -50.856 },
  { name: "Prudentópolis", lat: -25.215, lon: -50.998 },
  { name: "Telêmaco Borba", lat: -24.324, lon: -50.616 },
  { name: "Ventania", lat: -24.278, lon: -50.35 },
  { name: "Bituruna", lat: -26.158, lon: -51.731 },
  { name: "General Carneiro", lat: -26.353, lon: -52.011 },
  { name: "Porto Vitória", lat: -26.087, lon: -51.503 },
  { name: "Cruz Machado", lat: -26.04, lon: -51.297 },
  { name: "Paula Freitas", lat: -26.128, lon: -50.225 },
  { name: "Doutor Pedrinho", lat: -26.236, lon: -49.581 },
  { name: "Rio Negro", lat: -26.099, lon: -49.804 },
  { name: "Mafra", lat: -26.115, lon: -49.808 },
  { name: "Canoinhas", lat: -26.177, lon: -50.389 },
];

export const COLD_MONTHS = [5, 6, 7, 8, 9];

export function getHealthRecommendation(aqi: number): import("@/types/airQuality").HealthRecommendation {
  if (aqi <= 1) return HEALTH_RECOMMENDATIONS.bom;
  if (aqi === 2) return HEALTH_RECOMMENDATIONS.moderado;
  if (aqi === 3) return HEALTH_RECOMMENDATIONS.ruim;
  if (aqi === 4) return HEALTH_RECOMMENDATIONS["muito-ruim"];
  return HEALTH_RECOMMENDATIONS.perigoso;
}

export function getHealthRecommendationFromAQI(aqi: number): import("@/types/airQuality").HealthRecommendation {
  if (aqi <= 20) return HEALTH_RECOMMENDATIONS.bom;
  if (aqi <= 40) return HEALTH_RECOMMENDATIONS.bom;
  if (aqi <= 60) return HEALTH_RECOMMENDATIONS.moderado;
  if (aqi <= 80) return HEALTH_RECOMMENDATIONS.ruim;
  if (aqi <= 100) return HEALTH_RECOMMENDATIONS["muito-ruim"];
  return HEALTH_RECOMMENDATIONS.perigoso;
}

export function isColdMonth(): boolean {
  const currentMonth = new Date().getMonth() + 1;
  return COLD_MONTHS.includes(currentMonth);
}

export function formatAQIValue(aqi: number): string {
  return aqi.toFixed(0);
}

export function getAQIColor(aqi: number): string {
  if (aqi <= 50) return "text-green-600";
  if (aqi <= 100) return "text-yellow-600";
  if (aqi <= 150) return "text-orange-600";
  if (aqi <= 200) return "text-red-600";
  return "text-purple-600";
}

export function getAQIBgColor(aqi: number): string {
  if (aqi <= 50) return "bg-green-100";
  if (aqi <= 100) return "bg-yellow-100";
  if (aqi <= 150) return "bg-orange-100";
  if (aqi <= 200) return "bg-red-100";
  return "bg-purple-100";
}
