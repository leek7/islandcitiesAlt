/* eslint-disable */

type City = {
    name: string;
    population: number;
    island?: string;
  };
  
  function hasKai(cityArray: City[]): boolean {
    return Object.keys(populationCitiesKai(cityArray)).length > 0;
  }
  
  function populationCitiesKai(cityArray: City[]): Record<string, number> {
    return cityArray
      .filter((city) => {
        const words = city.name.toLowerCase().split(/[^a-z]+/);
        return words.includes('kai');
      })
      .reduce((acc: Record<string, number>, city) => {
        const island =
          city.island && city.island.trim() !== '' ? city.island : 'Unknown';
        acc[island] = (acc[island] ?? 0) + city.population;
        return acc;
      }, {});
  }