// Almacenamiento de jugadores
let players = JSON.parse(localStorage.getItem('players')) || [];
let currentChart = null;
let compareChart1 = null;
let compareChart2 = null;

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    initializeForm();
    initializeRangeInputs();
    loadPlayers();
    setupEventListeners();
});

// Inicializar formulario
function initializeForm() {
    const form = document.getElementById('playerForm');
    form.addEventListener('submit', handleFormSubmit);
}

// Manejar envío del formulario
function handleFormSubmit(e) {
    e.preventDefault();
    
    const player = {
        id: Date.now(),
        fullName: document.getElementById('fullName').value,
        height: parseInt(document.getElementById('height').value),
        weight: parseInt(document.getElementById('weight').value),
        birthPlace: document.getElementById('birthPlace').value,
        birthCountry: document.getElementById('birthCountry').value,
        preferredFoot: document.getElementById('preferredFoot').value,
        currentClub: document.getElementById('currentClub').value,
        clubHistory: document.getElementById('clubHistory').value.split(',').map(c => c.trim()).filter(c => c),
        skills: {
            speed: parseInt(document.getElementById('speed').value),
            stamina: parseInt(document.getElementById('stamina').value),
            jumping: parseInt(document.getElementById('jumping').value),
            dribbling: parseInt(document.getElementById('dribbling').value),
            shooting: parseInt(document.getElementById('shooting').value)
        }
    };
    
    players.push(player);
    savePlayers();
    loadPlayers();
    form.reset();
    updateRangeValues();
    
    // Mostrar mensaje de éxito
    alert(`¡Jugador ${player.fullName} registrado exitosamente!`);
}

// Inicializar inputs de rango
function initializeRangeInputs() {
    const ranges = ['speed', 'stamina', 'jumping', 'dribbling', 'shooting'];
    ranges.forEach(skill => {
        const input = document.getElementById(skill);
        const valueDisplay = document.getElementById(skill + 'Value');
        
        input.addEventListener('input', () => {
            valueDisplay.textContent = input.value;
        });
    });
}

// Actualizar valores de rango
function updateRangeValues() {
    const ranges = ['speed', 'stamina', 'jumping', 'dribbling', 'shooting'];
    ranges.forEach(skill => {
        const input = document.getElementById(skill);
        const valueDisplay = document.getElementById(skill + 'Value');
        valueDisplay.textContent = input.value;
    });
}

// Guardar jugadores en localStorage
function savePlayers() {
    localStorage.setItem('players', JSON.stringify(players));
}

// Cargar jugadores
function loadPlayers() {
    const playerSelect = document.getElementById('playerSelect');
    const player1Select = document.getElementById('player1Select');
    const player2Select = document.getElementById('player2Select');
    
    // Limpiar selects
    playerSelect.innerHTML = '<option value="">-- Seleccionar --</option>';
    player1Select.innerHTML = '<option value="">-- Seleccionar --</option>';
    player2Select.innerHTML = '<option value="">-- Seleccionar --</option>';
    
    // Llenar selects
    players.forEach(player => {
        const option = document.createElement('option');
        option.value = player.id;
        option.textContent = player.fullName;
        
        playerSelect.appendChild(option.cloneNode(true));
        player1Select.appendChild(option.cloneNode(true));
        player2Select.appendChild(option.cloneNode(true));
    });
}

// Configurar event listeners
function setupEventListeners() {
    document.getElementById('playerSelect').addEventListener('change', (e) => {
        const playerId = parseInt(e.target.value);
        if (playerId) {
            displayPlayer(playerId);
        } else {
            hidePlayerDisplay();
        }
    });
    
    document.getElementById('compareBtn').addEventListener('click', () => {
        const player1Id = parseInt(document.getElementById('player1Select').value);
        const player2Id = parseInt(document.getElementById('player2Select').value);
        
        if (player1Id && player2Id && player1Id !== player2Id) {
            comparePlayers(player1Id, player2Id);
        } else {
            alert('Por favor selecciona dos jugadores diferentes para comparar.');
        }
    });
}

// Mostrar jugador
function displayPlayer(playerId) {
    const player = players.find(p => p.id === playerId);
    if (!player) return;
    
    // Mostrar información básica
    document.getElementById('playerName').textContent = player.fullName;
    document.getElementById('playerClub').textContent = player.currentClub;
    document.getElementById('playerBirth').textContent = `${player.birthPlace}, ${player.birthCountry}`;
    document.getElementById('playerHeight').textContent = player.height;
    document.getElementById('playerWeight').textContent = player.weight;
    document.getElementById('playerFoot').textContent = player.preferredFoot;
    
    const clubs = player.clubHistory.length > 0 
        ? [player.currentClub, ...player.clubHistory].join(', ')
        : player.currentClub;
    document.getElementById('playerClubs').textContent = clubs;
    
    // Mostrar gráfico
    displayChart(player);
    
    // Mostrar sección
    document.getElementById('playerDisplay').classList.remove('hidden');
}

// Ocultar visualización de jugador
function hidePlayerDisplay() {
    document.getElementById('playerDisplay').classList.add('hidden');
    if (currentChart) {
        currentChart.destroy();
        currentChart = null;
    }
}

// Mostrar gráfico tipo FIFA
function displayChart(player) {
    const ctx = document.getElementById('playerChart').getContext('2d');
    
    // Destruir gráfico anterior si existe
    if (currentChart) {
        currentChart.destroy();
    }
    
    const skills = player.skills;
    const data = [
        skills.speed,
        skills.stamina,
        skills.jumping,
        skills.dribbling,
        skills.shooting
    ];
    
    currentChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Velocidad', 'Resistencia', 'Salto Alto', 'Regate', 'Fuerza de Disparo'],
            datasets: [{
                label: player.fullName,
                data: data,
                backgroundColor: 'rgba(102, 126, 234, 0.2)',
                borderColor: 'rgba(102, 126, 234, 1)',
                borderWidth: 3,
                pointBackgroundColor: 'rgba(102, 126, 234, 1)',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: 'rgba(102, 126, 234, 1)',
                pointRadius: 5,
                pointHoverRadius: 7
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        stepSize: 20,
                        font: {
                            size: 12
                        }
                    },
                    pointLabels: {
                        font: {
                            size: 14,
                            weight: 'bold'
                        },
                        color: '#333'
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    },
                    angleLines: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                }
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        font: {
                            size: 16,
                            weight: 'bold'
                        },
                        padding: 20
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleFont: {
                        size: 14
                    },
                    bodyFont: {
                        size: 14
                    },
                    padding: 12,
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + context.parsed.r + '/100';
                        }
                    }
                }
            }
        }
    });
}

// Comparar jugadores
function comparePlayers(player1Id, player2Id) {
    const player1 = players.find(p => p.id === player1Id);
    const player2 = players.find(p => p.id === player2Id);
    
    if (!player1 || !player2) return;
    
    // Actualizar nombres
    document.getElementById('comparePlayer1Name').textContent = player1.fullName;
    document.getElementById('comparePlayer2Name').textContent = player2.fullName;
    
    // Crear gráficos de comparación
    createComparisonChart('compareChart1', player1, 'rgba(102, 126, 234, 1)', 'rgba(102, 126, 234, 0.2)');
    createComparisonChart('compareChart2', player2, 'rgba(245, 87, 108, 1)', 'rgba(245, 87, 108, 0.2)');
    
    // Mostrar sección de comparación
    document.getElementById('comparisonDisplay').classList.remove('hidden');
}

// Crear gráfico de comparación
function createComparisonChart(canvasId, player, borderColor, backgroundColor) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    
    // Destruir gráfico anterior si existe
    if (canvasId === 'compareChart1' && compareChart1) {
        compareChart1.destroy();
    } else if (canvasId === 'compareChart2' && compareChart2) {
        compareChart2.destroy();
    }
    
    const skills = player.skills;
    const data = [
        skills.speed,
        skills.stamina,
        skills.jumping,
        skills.dribbling,
        skills.shooting
    ];
    
    const chart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Velocidad', 'Resistencia', 'Salto Alto', 'Regate', 'Fuerza de Disparo'],
            datasets: [{
                label: player.fullName,
                data: data,
                backgroundColor: backgroundColor,
                borderColor: borderColor,
                borderWidth: 3,
                pointBackgroundColor: borderColor,
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: borderColor,
                pointRadius: 5,
                pointHoverRadius: 7
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        stepSize: 20,
                        font: {
                            size: 11
                        }
                    },
                    pointLabels: {
                        font: {
                            size: 12,
                            weight: 'bold'
                        },
                        color: '#333'
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    },
                    angleLines: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleFont: {
                        size: 13
                    },
                    bodyFont: {
                        size: 13
                    },
                    padding: 10,
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + context.parsed.r + '/100';
                        }
                    }
                }
            }
        }
    });
    
    if (canvasId === 'compareChart1') {
        compareChart1 = chart;
    } else {
        compareChart2 = chart;
    }
}
