"use client";

import { useState, useMemo } from "react";

interface CitySelectorProps {
  cities: Array<{ name: string; lat: number; lon: number }>;
  selectedCity: string;
  onCityChange: (city: { name: string; lat: number; lon: number }) => void;
}

const COLD_CITIES = [
  "Guarapuava", "Palmas", "Ponta Grossa", "União da Vitória", "Irati",
  "Clevelândia", "Inácio Martins", "Reserva", "Prudentópolis", "Telêmaco Borba",
  "Ventania", "Bituruna", "General Carneiro", "Porto Vitória", "Cruz Machado",
  "Paula Freitas", "Doutor Pedrinho", "Rio Negro", "Mafra", "Canoinhas"
];

export function CitySelector({ cities, selectedCity, onCityChange }: CitySelectorProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const filteredCities = useMemo(() => {
    if (!searchTerm) return cities;
    return cities.filter((city) =>
      city.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [cities, searchTerm]);

  const coldCities = useMemo(() => {
    return filteredCities.filter((city) => COLD_CITIES.includes(city.name));
  }, [filteredCities]);

  const otherCities = useMemo(() => {
    return filteredCities.filter((city) => !COLD_CITIES.includes(city.name));
  }, [filteredCities]);

  const handleSelectCity = (city: { name: string; lat: number; lon: number }) => {
    onCityChange(city);
    setIsDropdownOpen(false);
    setSearchTerm("");
  };

  const selectedCityData = cities.find((c) => c.name === selectedCity);
  const isColdCity = selectedCityData ? COLD_CITIES.includes(selectedCityData.name) : false;

  return (
    <div className="rounded-2xl bg-white p-6 shadow-lg border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <span>📍</span> Selecione uma Cidade do Paraná
        </h3>
        {isColdCity && (
          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium flex items-center gap-1">
            <span>❄️</span> Cidade Fria
          </span>
        )}
      </div>

      <div className="relative">
        <div className="relative">
          <input
            type="text"
            placeholder="Buscar cidade..."
            value={isDropdownOpen ? searchTerm : selectedCity}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setIsDropdownOpen(true);
            }}
            onFocus={() => setIsDropdownOpen(true)}
            className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none text-gray-700 bg-gray-50 text-lg cursor-pointer"
          />
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <svg
              className={`w-6 h-6 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

        {isDropdownOpen && (
          <div className="absolute z-50 w-full mt-2 bg-white border-2 border-gray-200 rounded-xl shadow-xl max-h-96 overflow-y-auto">
            {filteredCities.length === 0 ? (
              <div className="p-4 text-gray-500 text-center">
                Nenhuma cidade encontrada
              </div>
            ) : (
              <>
                {coldCities.length > 0 && (
                  <div>
                    <div className="px-4 py-2 bg-blue-50 text-blue-700 font-semibold text-sm flex items-center gap-2 sticky top-0">
                      <span>❄️</span> Cidades Mais Frias
                    </div>
                    {coldCities.map((city) => (
                      <button
                        key={city.name}
                        onClick={() => handleSelectCity(city)}
                        className={`w-full px-4 py-3 text-left hover:bg-blue-50 transition-colors flex items-center justify-between ${
                          city.name === selectedCity ? "bg-blue-100" : ""
                        }`}
                      >
                        <span className="font-medium text-gray-700">{city.name}</span>
                        {city.name === selectedCity && (
                          <span className="text-blue-600">✓</span>
                        )}
                      </button>
                    ))}
                  </div>
                )}

                {coldCities.length > 0 && otherCities.length > 0 && (
                  <div className="border-t border-gray-200" />
                )}

                {otherCities.length > 0 && (
                  <div>
                    <div className="px-4 py-2 bg-gray-50 text-gray-600 font-semibold text-sm sticky top-0">
                      Outras Cidades
                    </div>
                    {otherCities.map((city) => (
                      <button
                        key={city.name}
                        onClick={() => handleSelectCity(city)}
                        className={`w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors flex items-center justify-between ${
                          city.name === selectedCity ? "bg-gray-100" : ""
                        }`}
                      >
                        <span className="font-medium text-gray-700">{city.name}</span>
                        {city.name === selectedCity && (
                          <span className="text-blue-600">✓</span>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>

      {isDropdownOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsDropdownOpen(false)}
        />
      )}

      <p className="text-sm text-gray-500 mt-4 flex items-center gap-2">
        <span>💡</span>
        Cidades mais frias são destacadas com ❄️ - maior atenção aos cuidados respiratórios!
      </p>
    </div>
  );
}
