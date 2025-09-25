"use strict";
/* eslint-disable */
function hasKai(cityArray) {
    return Object.keys(populationCitiesKai(cityArray)).length > 0;
}
function populationCitiesKai(cityArray) {
    return cityArray
        .filter((city) => {
        const words = city.name.toLowerCase().split(/[^a-z]+/);
        return words.includes('kai');
    })
        .reduce((acc, city) => {
        var _a;
        const island = city.island && city.island.trim() !== '' ? city.island : 'Unknown';
        acc[island] = ((_a = acc[island]) !== null && _a !== void 0 ? _a : 0) + city.population;
        return acc;
    }, {});
}
