// Gestión de datos de jugadores
let players = JSON.parse(localStorage.getItem('fifaPlayers')) || [];
let currentPlayerId = null;

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
	initializeSliders();
	loadPlayers();
	setupEventListeners();
});

// Configurar sliders de habilidades
function initializeSliders() {
	const sliders = document.querySelectorAll('.skill-slider');
	sliders.forEach(slider => {
		const valueDisplay = document.getElementById(slider.id + 'Value');
		slider.addEventListener('input', (e) => {
			valueDisplay.textContent = e.target.value;
		});
	});
}

// Event listeners
function setupEventListeners() {
	document.getElementById('playerForm').addEventListener('submit', savePlayer);
	document.getElementById('clearBtn').addEventListener('click', clearForm);
	document.getElementById('compareBtn').addEventListener('click', comparePlayers);
}

// Guardar jugador
function savePlayer(e) {
	e.preventDefault();
	
	const player = {
		id: currentPlayerId || Date.now().toString(),
		name: document.getElementById('playerName').value,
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

	// Actualizar o agregar jugador
	const index = players.findIndex(p => p.id === player.id);
	if (index >= 0) {
		players[index] = player;
	} else {
		players.push(player);
	}

	localStorage.setItem('fifaPlayers', JSON.stringify(players));
	loadPlayers();
	clearForm();
	alert('Jugador guardado exitosamente!');
}

// Cargar lista de jugadores
function loadPlayers() {
	const playersList = document.getElementById('playersList');
	playersList.innerHTML = '';

	if (players.length === 0) {
		playersList.innerHTML = '<p style="text-align: center; color: #999; padding: 20px;">No hay jugadores guardados aún.</p>';
		return;
	}

	players.forEach(player => {
		const card = document.createElement('div');
		card.className = 'player-card';
		card.innerHTML = `
			<button class="delete-btn" onclick="deletePlayer('${player.id}', event)">✕</button>
			<h4>${player.name}</h4>
			<p>🏆 ${player.currentClub}</p>
			<p>📍 ${player.birthPlace}, ${player.birthCountry}</p>
			<p>📊 Rating: ${calculateOverallRating(player.skills)}</p>
		`;
		card.addEventListener('click', () => displayPlayer(player.id));
		playersList.appendChild(card);
	});

	updateComparisonSelects();
}

// Calcular rating general
function calculateOverallRating(skills) {
	const total = Object.values(skills).reduce((sum, val) => sum + val, 0);
	return Math.round(total / Object.keys(skills).length);
}

// Mostrar jugador
function displayPlayer(playerId) {
	const player = players.find(p => p.id === playerId);
	if (!player) return;

	currentPlayerId = playerId;
	
	// Actualizar información básica
	document.getElementById('displayName').textContent = player.name;
	document.getElementById('displayHeight').textContent = `${player.height} cm`;
	document.getElementById('displayWeight').textContent = `${player.weight} kg`;
	document.getElementById('displayBirth').textContent = `${player.birthPlace}, ${player.birthCountry}`;
	document.getElementById('displayFoot').textContent = player.preferredFoot;
	document.getElementById('displayCurrentClub').textContent = player.currentClub;
	document.getElementById('displayHistory').textContent = player.clubHistory.length > 0 
		? player.clubHistory.join(' → ') 
		: 'Sin historial';

	// Dibujar gráfico radar
	drawRadarChart(player.skills, player.name);

	document.getElementById('displaySection').style.display = 'block';
	document.getElementById('displaySection').scrollIntoView({ behavior: 'smooth' });
}

// Dibujar gráfico radar tipo FIFA
function drawRadarChart(skills, playerName) {
	const canvas = document.getElementById('radarChart');
	const ctx = canvas.getContext('2d');
	const size = 400;
	canvas.width = size;
	canvas.height = size;
	const centerX = size / 2;
	const centerY = size / 2;
	const radius = size * 0.35;

	// Limpiar canvas
	ctx.clearRect(0, 0, size, size);

	// Configuración
	const skillLabels = ['Velocidad', 'Resistencia', 'Salto', 'Regate', 'Disparo'];
	const skillValues = [
		skills.speed,
		skills.stamina,
		skills.jumping,
		skills.dribbling,
		skills.shooting
	];
	const numSkills = skillLabels.length;
	const angleStep = (Math.PI * 2) / numSkills;

	// Dibujar círculos concéntricos
	ctx.strokeStyle = '#ddd';
	ctx.lineWidth = 1;
	for (let i = 1; i <= 5; i++) {
		ctx.beginPath();
		ctx.arc(centerX, centerY, (radius / 5) * i, 0, Math.PI * 2);
		ctx.stroke();
	}

	// Dibujar líneas radiales
	ctx.strokeStyle = '#ddd';
	ctx.lineWidth = 1;
	for (let i = 0; i < numSkills; i++) {
		const angle = (i * angleStep) - (Math.PI / 2);
		const x = centerX + Math.cos(angle) * radius;
		const y = centerY + Math.sin(angle) * radius;
		ctx.beginPath();
		ctx.moveTo(centerX, centerY);
		ctx.lineTo(x, y);
		ctx.stroke();
	}

	// Dibujar polígono de habilidades
	ctx.fillStyle = 'rgba(102, 126, 234, 0.3)';
	ctx.strokeStyle = '#667eea';
	ctx.lineWidth = 3;
	ctx.beginPath();

	for (let i = 0; i < numSkills; i++) {
		const angle = (i * angleStep) - (Math.PI / 2);
		const value = skillValues[i];
		const distance = (value / 100) * radius;
		const x = centerX + Math.cos(angle) * distance;
		const y = centerY + Math.sin(angle) * distance;

		if (i === 0) {
			ctx.moveTo(x, y);
		} else {
			ctx.lineTo(x, y);
		}
	}
	ctx.closePath();
	ctx.fill();
	ctx.stroke();

	// Dibujar puntos en los vértices
	ctx.fillStyle = '#667eea';
	for (let i = 0; i < numSkills; i++) {
		const angle = (i * angleStep) - (Math.PI / 2);
		const value = skillValues[i];
		const distance = (value / 100) * radius;
		const x = centerX + Math.cos(angle) * distance;
		const y = centerY + Math.sin(angle) * distance;
		ctx.beginPath();
		ctx.arc(x, y, 5, 0, Math.PI * 2);
		ctx.fill();
	}

	// Dibujar etiquetas
	ctx.fillStyle = '#333';
	ctx.font = 'bold 14px Arial';
	ctx.textAlign = 'center';
	for (let i = 0; i < numSkills; i++) {
		const angle = (i * angleStep) - (Math.PI / 2);
		const labelDistance = radius + 30;
		const x = centerX + Math.cos(angle) * labelDistance;
		const y = centerY + Math.sin(angle) * labelDistance;
		ctx.fillText(skillLabels[i], x, y);
		
		// Mostrar valor
		const value = skillValues[i];
		ctx.font = '12px Arial';
		ctx.fillText(value, x, y + 15);
	}

	// Título
	ctx.fillStyle = '#667eea';
	ctx.font = 'bold 18px Arial';
	ctx.textAlign = 'center';
	ctx.fillText(playerName, centerX, centerY - radius - 20);
}

// Comparar jugadores
function comparePlayers() {
	const player1Id = document.getElementById('comparePlayer1').value;
	const player2Id = document.getElementById('comparePlayer2').value;

	if (!player1Id || !player2Id) {
		alert('Por favor selecciona dos jugadores para comparar');
		return;
	}

	if (player1Id === player2Id) {
		alert('Selecciona dos jugadores diferentes');
		return;
	}

	const player1 = players.find(p => p.id === player1Id);
	const player2 = players.find(p => p.id === player2Id);

	if (!player1 || !player2) return;

	const comparisonDisplay = document.getElementById('comparisonDisplay');
	comparisonDisplay.innerHTML = `
		<div class="comparison-player">
			<h4>${player1.name}</h4>
			<div class="info-grid">
				<div class="info-item">
					<span class="info-label">Club:</span>
					<span>${player1.currentClub}</span>
				</div>
				<div class="info-item">
					<span class="info-label">Rating:</span>
					<span>${calculateOverallRating(player1.skills)}</span>
				</div>
			</div>
			<div class="comparison-radar">
				<canvas id="radar1" width="300" height="300"></canvas>
			</div>
		</div>
		<div class="comparison-player">
			<h4>${player2.name}</h4>
			<div class="info-grid">
				<div class="info-item">
					<span class="info-label">Club:</span>
					<span>${player2.currentClub}</span>
				</div>
				<div class="info-item">
					<span class="info-label">Rating:</span>
					<span>${calculateOverallRating(player2.skills)}</span>
				</div>
			</div>
			<div class="comparison-radar">
				<canvas id="radar2" width="300" height="300"></canvas>
			</div>
		</div>
	`;

	// Dibujar gráficos de comparación
	setTimeout(() => {
		drawComparisonRadar('radar1', player1.skills, player1.name);
		drawComparisonRadar('radar2', player2.skills, player2.name);
	}, 100);

	document.getElementById('comparisonSection').style.display = 'block';
	document.getElementById('comparisonSection').scrollIntoView({ behavior: 'smooth' });
}

// Dibujar gráfico radar para comparación
function drawComparisonRadar(canvasId, skills, playerName) {
	const canvas = document.getElementById(canvasId);
	const ctx = canvas.getContext('2d');
	const size = 300;
	const centerX = size / 2;
	const centerY = size / 2;
	const radius = size * 0.3;

	ctx.clearRect(0, 0, size, size);

	const skillLabels = ['Velocidad', 'Resistencia', 'Salto', 'Regate', 'Disparo'];
	const skillValues = [
		skills.speed,
		skills.stamina,
		skills.jumping,
		skills.dribbling,
		skills.shooting
	];
	const numSkills = skillLabels.length;
	const angleStep = (Math.PI * 2) / numSkills;

	// Círculos concéntricos
	ctx.strokeStyle = '#ddd';
	ctx.lineWidth = 1;
	for (let i = 1; i <= 5; i++) {
		ctx.beginPath();
		ctx.arc(centerX, centerY, (radius / 5) * i, 0, Math.PI * 2);
		ctx.stroke();
	}

	// Líneas radiales
	for (let i = 0; i < numSkills; i++) {
		const angle = (i * angleStep) - (Math.PI / 2);
		const x = centerX + Math.cos(angle) * radius;
		const y = centerY + Math.sin(angle) * radius;
		ctx.beginPath();
		ctx.moveTo(centerX, centerY);
		ctx.lineTo(x, y);
		ctx.stroke();
	}

	// Polígono
	ctx.fillStyle = 'rgba(102, 126, 234, 0.3)';
	ctx.strokeStyle = '#667eea';
	ctx.lineWidth = 2;
	ctx.beginPath();
	for (let i = 0; i < numSkills; i++) {
		const angle = (i * angleStep) - (Math.PI / 2);
		const value = skillValues[i];
		const distance = (value / 100) * radius;
		const x = centerX + Math.cos(angle) * distance;
		const y = centerY + Math.sin(angle) * distance;
		if (i === 0) ctx.moveTo(x, y);
		else ctx.lineTo(x, y);
	}
	ctx.closePath();
	ctx.fill();
	ctx.stroke();

	// Puntos
	ctx.fillStyle = '#667eea';
	for (let i = 0; i < numSkills; i++) {
		const angle = (i * angleStep) - (Math.PI / 2);
		const value = skillValues[i];
		const distance = (value / 100) * radius;
		const x = centerX + Math.cos(angle) * distance;
		const y = centerY + Math.sin(angle) * distance;
		ctx.beginPath();
		ctx.arc(x, y, 4, 0, Math.PI * 2);
		ctx.fill();
	}

	// Etiquetas
	ctx.fillStyle = '#333';
	ctx.font = 'bold 11px Arial';
	ctx.textAlign = 'center';
	for (let i = 0; i < numSkills; i++) {
		const angle = (i * angleStep) - (Math.PI / 2);
		const labelDistance = radius + 25;
		const x = centerX + Math.cos(angle) * labelDistance;
		const y = centerY + Math.sin(angle) * labelDistance;
		ctx.fillText(skillLabels[i], x, y);
		ctx.font = '10px Arial';
		ctx.fillText(skillValues[i], x, y + 12);
	}
}

// Actualizar selects de comparación
function updateComparisonSelects() {
	const select1 = document.getElementById('comparePlayer1');
	const select2 = document.getElementById('comparePlayer2');
	
	select1.innerHTML = '<option value="">Seleccionar Jugador 1...</option>';
	select2.innerHTML = '<option value="">Seleccionar Jugador 2...</option>';

	players.forEach(player => {
		const option1 = document.createElement('option');
		option1.value = player.id;
		option1.textContent = `${player.name} (${player.currentClub})`;
		select1.appendChild(option1);

		const option2 = document.createElement('option');
		option2.value = player.id;
		option2.textContent = `${player.name} (${player.currentClub})`;
		select2.appendChild(option2);
	});
}

// Eliminar jugador
function deletePlayer(playerId, event) {
	event.stopPropagation();
	if (confirm('¿Estás seguro de eliminar este jugador?')) {
		players = players.filter(p => p.id !== playerId);
		localStorage.setItem('fifaPlayers', JSON.stringify(players));
		loadPlayers();
		if (currentPlayerId === playerId) {
			document.getElementById('displaySection').style.display = 'none';
			currentPlayerId = null;
		}
	}
}

// Limpiar formulario
function clearForm() {
	document.getElementById('playerForm').reset();
	currentPlayerId = null;
	document.querySelectorAll('.skill-value').forEach(el => el.textContent = '50');
}
