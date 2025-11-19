// Demo Players - Jugadores de ejemplo para probar la aplicación
// Para usar estos jugadores, copia este array y pégalo en la consola del navegador:
// localStorage.setItem('fifaPlayers', JSON.stringify(demoPlayers));
// Luego recarga la página

const demoPlayers = [
    {
        id: 1,
        fullName: "Cristiano Ronaldo",
        birthPlace: "Funchal",
        birthCountry: "Portugal",
        preferredFoot: "Derecha",
        height: 187,
        weight: 83,
        pace: 89,
        stamina: 85,
        jumping: 95,
        dribbling: 88,
        shooting: 93,
        passing: 82,
        overall: 89,
        clubHistory: "Sporting CP (2002-2003), Manchester United (2003-2009), Real Madrid (2009-2018), Juventus (2018-2021), Manchester United (2021-2022)",
        currentClub: "Al Nassr"
    },
    {
        id: 2,
        fullName: "Lionel Messi",
        birthPlace: "Rosario",
        birthCountry: "Argentina",
        preferredFoot: "Izquierda",
        height: 170,
        weight: 72,
        pace: 85,
        stamina: 82,
        jumping: 68,
        dribbling: 95,
        shooting: 90,
        passing: 91,
        overall: 85,
        clubHistory: "FC Barcelona (2004-2021), Paris Saint-Germain (2021-2023)",
        currentClub: "Inter Miami CF"
    },
    {
        id: 3,
        fullName: "Kylian Mbappé",
        birthPlace: "Bondy",
        birthCountry: "Francia",
        preferredFoot: "Derecha",
        height: 178,
        weight: 73,
        pace: 97,
        stamina: 88,
        jumping: 78,
        dribbling: 92,
        shooting: 89,
        passing: 80,
        overall: 87,
        clubHistory: "AS Monaco (2015-2017), Paris Saint-Germain (2017-2024)",
        currentClub: "Real Madrid"
    },
    {
        id: 4,
        fullName: "Erling Haaland",
        birthPlace: "Leeds",
        birthCountry: "Noruega",
        preferredFoot: "Izquierda",
        height: 194,
        weight: 88,
        pace: 89,
        stamina: 85,
        jumping: 85,
        dribbling: 80,
        shooting: 94,
        passing: 75,
        overall: 85,
        clubHistory: "Molde FK (2017-2019), Red Bull Salzburg (2019-2020), Borussia Dortmund (2020-2022)",
        currentClub: "Manchester City"
    },
    {
        id: 5,
        fullName: "Neymar Jr",
        birthPlace: "Mogi das Cruzes",
        birthCountry: "Brasil",
        preferredFoot: "Derecha",
        height: 175,
        weight: 68,
        pace: 87,
        stamina: 80,
        jumping: 61,
        dribbling: 94,
        shooting: 85,
        passing: 86,
        overall: 82,
        clubHistory: "Santos (2009-2013), FC Barcelona (2013-2017), Paris Saint-Germain (2017-2023)",
        currentClub: "Al Hilal"
    },
    {
        id: 6,
        fullName: "Kevin De Bruyne",
        birthPlace: "Drongen",
        birthCountry: "Bélgica",
        preferredFoot: "Derecha",
        height: 181,
        weight: 70,
        pace: 76,
        stamina: 88,
        jumping: 65,
        dribbling: 87,
        shooting: 86,
        passing: 93,
        overall: 83,
        clubHistory: "Genk (2005-2012), Chelsea (2012-2014), VfL Wolfsburg (2014-2015)",
        currentClub: "Manchester City"
    }
];

// Instrucciones para cargar los jugadores de demostración:
console.log(`
╔══════════════════════════════════════════════════════════════╗
║          FIFA PLAYER MANAGER - Demo Players                  ║
╚══════════════════════════════════════════════════════════════╝

Para cargar los jugadores de demostración:

1. Abre la consola del navegador (F12)
2. Copia y pega este comando:

   localStorage.setItem('fifaPlayers', JSON.stringify(${JSON.stringify(demoPlayers)}));

3. Recarga la página (F5)

¡Ahora tendrás 6 jugadores de ejemplo para probar la aplicación!

Incluye:
- Cristiano Ronaldo (Al Nassr)
- Lionel Messi (Inter Miami)
- Kylian Mbappé (Real Madrid)
- Erling Haaland (Manchester City)
- Neymar Jr (Al Hilal)
- Kevin De Bruyne (Manchester City)
`);
