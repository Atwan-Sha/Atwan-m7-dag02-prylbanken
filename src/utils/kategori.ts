// Bonus · Record<Kategori, string>: ett objekt med EN nyckel för varje kategori.
// UPPGIFT: Fyll i en kort beskrivning för varje kategori. TypeScript klagar om du glömmer en.
import type { Kategori } from '../types.ts';

export const kategoriBeskrivning: Record<Kategori, string> = {
	Verktyg: 'Prylar som används för att utföra olika uppgifter.',
	Sport: 'Prylar som används för idrott och motion.',
	Fest: 'Prylar som används för fester och tillställningar.',
	Trädgård: 'Prylar som används för trädgårdsarbete.',
	Teknik: 'Prylar som används för tekniska ändamål.',
};

// UPPGIFT: returnera beskrivningen för kategorin
export function beskrivKategori(kategori: Kategori): string {
	return kategoriBeskrivning[kategori];
}
