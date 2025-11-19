// FIFA Player Manager - JavaScript
class PlayerManager {
    constructor() {
        this.players = this.loadPlayers();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateSliderValues();
        this.renderPlayers();
        this.updateCompareSelectors();
    }

    setupEventListeners() {
        // Tab navigation
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchTab(e.target.dataset.tab));
        });

        // Form submission
        document.getElementById('playerForm').addEventListener('submit', (e) => this.handleSubmit(e));

        // Slider updates
        document.querySelectorAll('.slider').forEach(slider => {
            slider.addEventListener('input', (e) => this.updateSliderValue(e.target));
        });

        // Compare selectors
        document.getElementById('player1Select').addEventListener('change', () => this.comparePlayers());
        document.getElementById('player2Select').addEventListener('change', () => this.comparePlayers());

        // Modal close
        document.querySelector('.close').addEventListener('click', () => this.closeModal());
        window.addEventListener('click', (e) => {
            if (e.target.id === 'playerModal') this.closeModal();
        });
    }

    switchTab(tabName) {
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.tab === tabName) {
                btn.classList.add('active');
            }
        });

        // Update tab content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(tabName).classList.add('active');

        // Update compare selectors when switching to compare tab
        if (tabName === 'compare') {
            this.updateCompareSelectors();
        }
    }

    updateSliderValues() {
        document.querySelectorAll('.slider').forEach(slider => {
            this.updateSliderValue(slider);
        });
    }

    updateSliderValue(slider) {
        const valueSpan = document.getElementById(slider.id + 'Value');
        if (valueSpan) {
            valueSpan.textContent = slider.value;
        }
    }

    handleSubmit(e) {
        e.preventDefault();

        const player = {
            id: Date.now(),
            fullName: document.getElementById('fullName').value,
            birthPlace: document.getElementById('birthPlace').value,
            birthCountry: document.getElementById('birthCountry').value,
            preferredFoot: document.getElementById('preferredFoot').value,
            height: parseInt(document.getElementById('height').value),
            weight: parseInt(document.getElementById('weight').value),
            pace: parseInt(document.getElementById('pace').value),
            stamina: parseInt(document.getElementById('stamina').value),
            jumping: parseInt(document.getElementById('jumping').value),
            dribbling: parseInt(document.getElementById('dribbling').value),
            shooting: parseInt(document.getElementById('shooting').value),
            passing: parseInt(document.getElementById('passing').value),
            clubHistory: document.getElementById('clubHistory').value,
            currentClub: document.getElementById('currentClub').value
        };

        // Calculate overall rating
        player.overall = this.calculateOverall(player);

        this.players.push(player);
        this.savePlayers();
        this.showSuccessMessage('✅ ¡Jugador creado exitosamente!');
        
        // Reset form and switch to players list
        e.target.reset();
        this.updateSliderValues();
        this.switchTab('players-list');
        this.renderPlayers();
        this.updateCompareSelectors();
    }

    calculateOverall(player) {
        const stats = [
            player.pace,
            player.stamina,
            player.jumping,
            player.dribbling,
            player.shooting,
            player.passing
        ];
        return Math.round(stats.reduce((a, b) => a + b, 0) / stats.length);
    }

    renderPlayers() {
        const grid = document.getElementById('playersGrid');
        const emptyState = document.getElementById('emptyState');

        if (this.players.length === 0) {
            grid.style.display = 'none';
            emptyState.style.display = 'block';
            return;
        }

        grid.style.display = 'grid';
        emptyState.style.display = 'none';
        
        grid.innerHTML = this.players.map(player => this.createPlayerCard(player)).join('');

        // Add event listeners to cards
        this.players.forEach(player => {
            const viewBtn = document.querySelector(`[data-view-id="${player.id}"]`);
            const deleteBtn = document.querySelector(`[data-delete-id="${player.id}"]`);
            
            if (viewBtn) {
                viewBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.showPlayerDetails(player);
                });
            }
            
            if (deleteBtn) {
                deleteBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.deletePlayer(player.id);
                });
            }
        });
    }

    createPlayerCard(player) {
        const ratingColor = this.getRatingColor(player.overall);
        
        return `
            <div class="player-card" onclick="window.playerManager.showPlayerDetails(${JSON.stringify(player).replace(/"/g, '&quot;')})">
                <div class="player-header">
                    <div class="player-name">${player.fullName}</div>
                    <div class="player-rating" style="color: ${ratingColor}">${player.overall}</div>
                </div>
                <div class="player-club">🏟️ ${player.currentClub}</div>
                <div class="player-physical">
                    <div class="physical-item">📏 <strong>${player.height}</strong> cm</div>
                    <div class="physical-item">⚖️ <strong>${player.weight}</strong> kg</div>
                    <div class="physical-item">🦶 <strong>${player.preferredFoot}</strong></div>
                </div>
                <div class="player-stats">
                    <div class="stat-item">
                        <span class="stat-label">⚡ Velocidad</span>
                        <span class="stat-value">${player.pace}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">💪 Resistencia</span>
                        <span class="stat-value">${player.stamina}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">🦘 Salto</span>
                        <span class="stat-value">${player.jumping}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">🎯 Regate</span>
                        <span class="stat-value">${player.dribbling}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">⚽ Disparo</span>
                        <span class="stat-value">${player.shooting}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">📤 Pase</span>
                        <span class="stat-value">${player.passing}</span>
                    </div>
                </div>
                <div class="player-actions">
                    <button class="btn-view" data-view-id="${player.id}">👁️ Ver Detalles</button>
                    <button class="btn-delete" data-delete-id="${player.id}">🗑️ Eliminar</button>
                </div>
            </div>
        `;
    }

    getRatingColor(rating) {
        if (rating >= 85) return '#ffd700'; // Gold
        if (rating >= 75) return '#00ff87'; // Green
        if (rating >= 65) return '#00d9ff'; // Blue
        return '#b8b8d1'; // Gray
    }

    showPlayerDetails(player) {
        const modal = document.getElementById('playerModal');
        const modalBody = document.getElementById('modalBody');

        modalBody.innerHTML = `
            <div class="modal-player-detail">
                <div>
                    <div class="detail-section">
                        <h4>👤 Información Personal</h4>
                        <div class="info-grid">
                            <div class="info-row">
                                <span class="info-label">Nombre Completo:</span>
                                <span class="info-value">${player.fullName}</span>
                            </div>
                            <div class="info-row">
                                <span class="info-label">Lugar de Nacimiento:</span>
                                <span class="info-value">${player.birthPlace}</span>
                            </div>
                            <div class="info-row">
                                <span class="info-label">País:</span>
                                <span class="info-value">${player.birthCountry}</span>
                            </div>
                            <div class="info-row">
                                <span class="info-label">Pierna Hábil:</span>
                                <span class="info-value">${player.preferredFoot}</span>
                            </div>
                        </div>
                    </div>

                    <div class="detail-section">
                        <h4>💪 Características Físicas</h4>
                        <div class="info-grid">
                            <div class="info-row">
                                <span class="info-label">Altura:</span>
                                <span class="info-value">${player.height} cm</span>
                            </div>
                            <div class="info-row">
                                <span class="info-label">Peso:</span>
                                <span class="info-value">${player.weight} kg</span>
                            </div>
                        </div>
                    </div>

                    <div class="detail-section">
                        <h4>🏆 Clubes</h4>
                        <div class="info-grid">
                            <div class="info-row">
                                <span class="info-label">Club Actual:</span>
                                <span class="info-value">${player.currentClub}</span>
                            </div>
                            ${player.clubHistory ? `
                            <div class="info-row">
                                <span class="info-label">Historial:</span>
                                <span class="info-value">${player.clubHistory}</span>
                            </div>
                            ` : ''}
                        </div>
                    </div>
                </div>

                <div>
                    <div class="detail-section">
                        <h4>⭐ Estadísticas FIFA</h4>
                        <div style="text-align: center; margin-bottom: 20px;">
                            <div style="font-size: 4rem; font-weight: bold; color: ${this.getRatingColor(player.overall)}">
                                ${player.overall}
                            </div>
                            <div style="color: var(--text-gray);">Overall Rating</div>
                        </div>
                        <div class="chart-container">
                            <canvas id="detailRadarChart"></canvas>
                        </div>
                        <div class="info-grid" style="margin-top: 20px;">
                            <div class="info-row">
                                <span class="info-label">⚡ Velocidad:</span>
                                <span class="info-value">${player.pace}</span>
                            </div>
                            <div class="info-row">
                                <span class="info-label">💪 Resistencia:</span>
                                <span class="info-value">${player.stamina}</span>
                            </div>
                            <div class="info-row">
                                <span class="info-label">🦘 Salto Alto:</span>
                                <span class="info-value">${player.jumping}</span>
                            </div>
                            <div class="info-row">
                                <span class="info-label">🎯 Regate:</span>
                                <span class="info-value">${player.dribbling}</span>
                            </div>
                            <div class="info-row">
                                <span class="info-label">⚽ Disparo:</span>
                                <span class="info-value">${player.shooting}</span>
                            </div>
                            <div class="info-row">
                                <span class="info-label">📤 Pase:</span>
                                <span class="info-value">${player.passing}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        modal.style.display = 'block';

        // Create radar chart
        setTimeout(() => {
            this.createRadarChart('detailRadarChart', player, null);
        }, 100);
    }

    closeModal() {
        document.getElementById('playerModal').style.display = 'none';
    }

    deletePlayer(id) {
        if (confirm('¿Estás seguro de que quieres eliminar este jugador?')) {
            this.players = this.players.filter(p => p.id !== id);
            this.savePlayers();
            this.renderPlayers();
            this.updateCompareSelectors();
            this.showSuccessMessage('✅ Jugador eliminado');
        }
    }

    updateCompareSelectors() {
        const select1 = document.getElementById('player1Select');
        const select2 = document.getElementById('player2Select');

        const options = '<option value="">Seleccionar jugador...</option>' + 
            this.players.map(p => `<option value="${p.id}">${p.fullName} (${p.currentClub})</option>`).join('');

        select1.innerHTML = options;
        select2.innerHTML = options;
    }

    comparePlayers() {
        const player1Id = parseInt(document.getElementById('player1Select').value);
        const player2Id = parseInt(document.getElementById('player2Select').value);

        if (!player1Id || !player2Id) {
            document.getElementById('comparisonResult').innerHTML = '';
            return;
        }

        if (player1Id === player2Id) {
            document.getElementById('comparisonResult').innerHTML = 
                '<div style="text-align: center; color: var(--text-gray); padding: 40px;">⚠️ Selecciona dos jugadores diferentes</div>';
            return;
        }

        const player1 = this.players.find(p => p.id === player1Id);
        const player2 = this.players.find(p => p.id === player2Id);

        document.getElementById('comparisonResult').innerHTML = `
            <div class="compare-card">
                <h3>${player1.fullName}</h3>
                <div style="text-align: center; margin-bottom: 20px;">
                    <div style="font-size: 3rem; font-weight: bold; color: ${this.getRatingColor(player1.overall)}">
                        ${player1.overall}
                    </div>
                </div>
                <div class="chart-container">
                    <canvas id="player1Chart"></canvas>
                </div>
                <div class="compare-details">
                    <div class="detail-row">
                        <span class="detail-label">🏟️ Club:</span>
                        <span class="detail-value">${player1.currentClub}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">🌍 País:</span>
                        <span class="detail-value">${player1.birthCountry}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">📏 Altura:</span>
                        <span class="detail-value">${player1.height} cm</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">⚖️ Peso:</span>
                        <span class="detail-value">${player1.weight} kg</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">🦶 Pierna:</span>
                        <span class="detail-value">${player1.preferredFoot}</span>
                    </div>
                </div>
            </div>

            <div class="compare-card">
                <h3>${player2.fullName}</h3>
                <div style="text-align: center; margin-bottom: 20px;">
                    <div style="font-size: 3rem; font-weight: bold; color: ${this.getRatingColor(player2.overall)}">
                        ${player2.overall}
                    </div>
                </div>
                <div class="chart-container">
                    <canvas id="player2Chart"></canvas>
                </div>
                <div class="compare-details">
                    <div class="detail-row">
                        <span class="detail-label">🏟️ Club:</span>
                        <span class="detail-value">${player2.currentClub}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">🌍 País:</span>
                        <span class="detail-value">${player2.birthCountry}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">📏 Altura:</span>
                        <span class="detail-value">${player2.height} cm</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">⚖️ Peso:</span>
                        <span class="detail-value">${player2.weight} kg</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">🦶 Pierna:</span>
                        <span class="detail-value">${player2.preferredFoot}</span>
                    </div>
                </div>
            </div>
        `;

        // Create comparison charts
        setTimeout(() => {
            this.createRadarChart('player1Chart', player1, null);
            this.createRadarChart('player2Chart', player2, null);
        }, 100);
    }

    createRadarChart(canvasId, player1, player2) {
        const ctx = document.getElementById(canvasId);
        if (!ctx) return;

        const data = {
            labels: ['Velocidad', 'Resistencia', 'Salto', 'Regate', 'Disparo', 'Pase'],
            datasets: [{
                label: player1.fullName,
                data: [player1.pace, player1.stamina, player1.jumping, player1.dribbling, player1.shooting, player1.passing],
                backgroundColor: 'rgba(0, 255, 135, 0.2)',
                borderColor: 'rgba(0, 255, 135, 1)',
                borderWidth: 2,
                pointBackgroundColor: 'rgba(0, 255, 135, 1)',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: 'rgba(0, 255, 135, 1)'
            }]
        };

        if (player2) {
            data.datasets.push({
                label: player2.fullName,
                data: [player2.pace, player2.stamina, player2.jumping, player2.dribbling, player2.shooting, player2.passing],
                backgroundColor: 'rgba(0, 217, 255, 0.2)',
                borderColor: 'rgba(0, 217, 255, 1)',
                borderWidth: 2,
                pointBackgroundColor: 'rgba(0, 217, 255, 1)',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: 'rgba(0, 217, 255, 1)'
            });
        }

        new Chart(ctx, {
            type: 'radar',
            data: data,
            options: {
                responsive: true,
                maintainAspectRatio: true,
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 99,
                        ticks: {
                            stepSize: 20,
                            color: '#b8b8d1'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        pointLabels: {
                            color: '#ffffff',
                            font: {
                                size: 12,
                                weight: 'bold'
                            }
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }

    showSuccessMessage(message) {
        const msg = document.createElement('div');
        msg.className = 'success-message';
        msg.textContent = message;
        document.body.appendChild(msg);

        setTimeout(() => {
            msg.remove();
        }, 3000);
    }

    loadPlayers() {
        const data = localStorage.getItem('fifaPlayers');
        return data ? JSON.parse(data) : [];
    }

    savePlayers() {
        localStorage.setItem('fifaPlayers', JSON.stringify(this.players));
    }
}

// Initialize the app
window.addEventListener('DOMContentLoaded', () => {
    window.playerManager = new PlayerManager();
});
