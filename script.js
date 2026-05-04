// CANVAS SETUP

const canvas = document.getElementById('c');
const ctx    = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);


// TEMAS

const THEMES = {
  sunny:  { bodyClass: 'theme-sunny',  gradTop: '#1a6faa', gradBot: '#0d4a7a' },
  cloudy: { bodyClass: 'theme-cloudy', gradTop: '#3a5068', gradBot: '#2a3a4a' },
  rain:   { bodyClass: 'theme-rain',   gradTop: '#162535', gradBot: '#0e1c2e' },
  storm:  { bodyClass: 'theme-storm',  gradTop: '#10101e', gradBot: '#080810' },
  snow:   { bodyClass: 'theme-snow',   gradTop: '#3a5060', gradBot: '#2a3d50' },
  night:  { bodyClass: 'theme-night',  gradTop: '#060c1e', gradBot: '#020612' },
  fog:    { bodyClass: 'theme-fog',    gradTop: '#283038', gradBot: '#1e2830' },
};

let currentTheme = 'sunny';

// Aplica o tema visual (cores, gradientes) baseado no clima

function applyTheme(name) {
  const theme = THEMES[name] || THEMES.sunny;
  currentTheme = name;
  document.body.className = '';
  document.body.classList.add(theme.bodyClass);
}


// PARTÍCULAS 

let particles    = [];
let lightningTimer = 0;
let animFrameId  = null;

function makeRainParticles(n = 200) {
  particles = Array.from({ length: n }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    len: 18 + Math.random() * 14,
    speed: 14 + Math.random() * 10,
    opacity: 0.25 + Math.random() * 0.35,
  }));
}

// Para neve, partículas mais lentas, maiores e com leve deriva horizontal

function makeSnowParticles(n = 140) {
  particles = Array.from({ length: n }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: 2 + Math.random() * 4,
    speed: 1 + Math.random() * 2,
    drift: (Math.random() - 0.5) * 0.6,
    opacity: 0.4 + Math.random() * 0.5,
  }));
}

// Para neve, partículas mais lentas, maiores e com leve deriva horizontal

function makeStarsParticles(n = 120) {
  particles = Array.from({ length: n }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: 0.5 + Math.random() * 1.5,
    twinkle: Math.random() * Math.PI * 2,
    speed: 0.02 + Math.random() * 0.03,
  }));
}


// ANIMAÇÕES

function drawBackground() {
  const theme = THEMES[currentTheme] || THEMES.sunny;
  const grad  = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0, theme.gradTop);
  grad.addColorStop(1, theme.gradBot);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// Desenha um raio com ramificações aleatórias a partir do topo, e um flash de luz

function drawLightning(x) {
  ctx.save();
  ctx.strokeStyle = 'rgba(220, 220, 255, 0.85)';
  ctx.lineWidth   = 2;
  ctx.shadowColor = '#aaaaff';
  ctx.shadowBlur  = 18;
  ctx.beginPath();
  let cx = x, cy = 0;
  while (cy < canvas.height * 0.7) {
    ctx.lineTo(cx, cy);
    cx += (Math.random() - 0.5) * 60;
    cy += 40 + Math.random() * 40;
  }
  ctx.stroke();
  ctx.restore();
  ctx.fillStyle = 'rgba(200, 200, 255, 0.06)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// Para chuva e tempestade, desenha as linhas das gotas caindo. Para tempestade, também desenha os raios.

function animateRain() {
  drawBackground();
  ctx.beginPath();
  particles.forEach(p => {
    ctx.globalAlpha = p.opacity;
    ctx.strokeStyle = '#a0c8e8';
    ctx.lineWidth   = 1;
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(p.x - 2, p.y + p.len);
    ctx.stroke();
    p.y += p.speed;
    if (p.y > canvas.height) { p.y = -p.len; p.x = Math.random() * canvas.width; }
  });
  ctx.globalAlpha = 1;
}

// Para chuva e tempestade, desenha as linhas das gotas caindo. Para tempestade, também desenha os raios.

function animateStorm() {
  animateRain();
  lightningTimer--;
  if (lightningTimer <= 0) {
    drawLightning(Math.random() * canvas.width);
    lightningTimer = 60 + Math.random() * 120;
  }
}

// Para neve, desenha círculos brancos caindo com leve deriva horizontal. Para noite, as partículas são estrelas que brilham com efeito de twinkle. Para neblina, desenha camadas de gradientes translúcidos se movendo lentamente.

function animateSnow() {
  drawBackground();
  particles.forEach(p => {
    ctx.globalAlpha = p.opacity;
    ctx.fillStyle   = '#ddeeff';
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
    p.y += p.speed;
    p.x += p.drift;
    if (p.y > canvas.height) { p.y = -p.r * 2; p.x = Math.random() * canvas.width; }
    if (p.x > canvas.width)  p.x = 0;
    if (p.x < 0)             p.x = canvas.width;
  });
  ctx.globalAlpha = 1;
}

function animateNight() {
  drawBackground();
  particles.forEach(p => {
    p.twinkle += p.speed;
    const alpha = 0.4 + Math.sin(p.twinkle) * 0.4;
    ctx.globalAlpha = alpha;
    ctx.fillStyle   = '#ffffff';
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
}

function animateFog() {
  drawBackground();
  const time = Date.now() * 0.0003;
  for (let i = 0; i < 5; i++) {
    const x    = (Math.sin(time + i * 1.3) * 0.5 + 0.5) * canvas.width;
    const y    = canvas.height * (0.3 + i * 0.1);
    const grad = ctx.createRadialGradient(x, y, 0, x, y, canvas.width * 0.6);
    grad.addColorStop(0, 'rgba(180,200,210,0.06)');
    grad.addColorStop(1, 'rgba(180,200,210,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
}

function animateSunny() {
  drawBackground();
  const cx   = canvas.width * 0.82;
  const cy   = canvas.height * 0.12;
  const time = Date.now() * 0.0005;
  for (let i = 0; i < 8; i++) {
    const angle  = (i / 8) * Math.PI * 2 + time;
    const x2     = cx + Math.cos(angle) * canvas.width * 0.5;
    const y2     = cy + Math.sin(angle) * canvas.height * 0.5;
    const g      = ctx.createLinearGradient(cx, cy, x2, y2);
    g.addColorStop(0, 'rgba(255,230,120,0.07)');
    g.addColorStop(1, 'rgba(255,230,120,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    const offset = (Math.PI * 2) / 8 / 2;
    ctx.arc(cx, cy, canvas.width, angle - offset, angle + offset);
    ctx.closePath();
    ctx.fill();
  }
}

function animateCloudy() { drawBackground(); }

const ANIMATORS = {
  sunny:  animateSunny,
  cloudy: animateCloudy,
  rain:   animateRain,
  storm:  animateStorm,
  snow:   animateSnow,
  night:  animateNight,
  fog:    animateFog,
};

function startAnimation(theme) {
  if (animFrameId) cancelAnimationFrame(animFrameId);
  particles      = [];
  lightningTimer = 60;

  if (theme === 'rain' || theme === 'storm') makeRainParticles(theme === 'storm' ? 250 : 160);
  if (theme === 'snow')  makeSnowParticles();
  if (theme === 'night') makeStarsParticles();

  const animator = ANIMATORS[theme] || animateSunny;
  function loop() { animator(); animFrameId = requestAnimationFrame(loop); }
  loop();
}


// OWM WEATHER ID + ícone Bootstrap 

function owmInfo(id, isDay) {
  // Thunderstorm
  if (id >= 200 && id < 300) return { iconClass: 'bi-lightning-rain',   desc: 'Tempestade',         theme: 'storm'  };
  // Drizzle
  if (id >= 300 && id < 400) return { iconClass: 'bi-cloud-drizzle',    desc: 'Garoa',              theme: 'rain'   };
  // Rain
  if (id === 500)             return { iconClass: 'bi-cloud-rain',       desc: 'Chuva leve',         theme: 'rain'   };
  if (id === 501)             return { iconClass: 'bi-cloud-rain-heavy', desc: 'Chuva moderada',     theme: 'rain'   };
  if (id >= 502 && id < 511) return { iconClass: 'bi-cloud-rain-heavy', desc: 'Chuva forte',        theme: 'rain'   };
  if (id === 511)             return { iconClass: 'bi-cloud-sleet',      desc: 'Chuva congelante',   theme: 'snow'   };
  if (id >= 520 && id < 600) return { iconClass: 'bi-cloud-rain',       desc: 'Pancadas de chuva',  theme: 'rain'   };
  // Snow
  if (id >= 600 && id < 700) return { iconClass: 'bi-cloud-snow',       desc: 'Neve',               theme: 'snow'   };
  // Atmosphere
  if (id === 701 || id === 741) return { iconClass: 'bi-cloud-fog2',    desc: 'Neblina',            theme: 'fog'    };
  if (id >= 700 && id < 800)    return { iconClass: 'bi-wind',          desc: 'Névoa',              theme: 'fog'    };
  // Clear
  if (id === 800) return isDay
    ? { iconClass: 'bi-sun',               desc: 'Céu limpo',          theme: 'sunny' }
    : { iconClass: 'bi-moon-stars',        desc: 'Céu limpo',          theme: 'night' };
  // Clouds
  if (id === 801) return isDay
    ? { iconClass: 'bi-cloud-sun',         desc: 'Poucas nuvens',      theme: 'sunny' }
    : { iconClass: 'bi-cloud-moon',        desc: 'Poucas nuvens',      theme: 'night' };
  if (id === 802) return { iconClass: 'bi-cloud',            desc: 'Nuvens esparsas',    theme: 'cloudy' };
  if (id >= 803) return  { iconClass: 'bi-clouds',           desc: 'Encoberto',          theme: 'cloudy' };

  return { iconClass: 'bi-thermometer-half', desc: 'Indefinido', theme: 'cloudy' };
}


// UTILITÁRIOS

function fmt(n, decimals = 0) {
  return Number(n).toFixed(decimals);
}

function fmtTime(unixTs) {
  const d = new Date(unixTs * 1000);
  return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

function fmtHour(unixTs) {
  const d = new Date(unixTs * 1000);
  return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

function fmtDayName(unixTs) {
  const d     = new Date(unixTs * 1000);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  d.setHours(0, 0, 0, 0);
  const diff = Math.round((d - today) / 86400000);
  if (diff === 0) return 'Hoje';
  if (diff === 1) return 'Amanhã';
  return new Date(unixTs * 1000).toLocaleDateString('pt-BR', { weekday: 'short' })
    .replace('.', '')
    .replace(/^\w/, c => c.toUpperCase());
}


// GEOCODING (OpenWeatherMap)

const OWM_KEY = '9a0e7950fa9e17615f68cf6629ac5db1';

async function geocode(cityName) {
  const url  = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(cityName)}&limit=1&appid=${OWM_KEY}`;
  const res  = await fetch(url);
  const data = await res.json();
  if (!data || data.length === 0) throw new Error('Cidade não encontrada');
  return data[0]; // { name, country, lat, lon, state }
}


// FETCH CLIMA 

async function fetchWeather(lat, lon) {
  const base = `lat=${lat}&lon=${lon}&appid=${OWM_KEY}&lang=pt_br&units=metric`;

  const [curRes, fctRes] = await Promise.all([
    fetch(`https://api.openweathermap.org/data/2.5/weather?${base}`),
    fetch(`https://api.openweathermap.org/data/2.5/forecast?${base}&cnt=40`),
  ]);

  if (!curRes.ok || !fctRes.ok) throw new Error('Erro ao buscar clima');

  const [current, forecast] = await Promise.all([curRes.json(), fctRes.json()]);
  return { current, forecast };
}


// RENDER UI

function renderWeather({ current: cur, forecast: fct }, cityInfo) {
  const now    = new Date();
  const isDay  = cur.dt > cur.sys.sunrise && cur.dt < cur.sys.sunset ? 1 : 0;
  const info   = owmInfo(cur.weather[0].id, isDay);
  const list   = fct.list; // intervalos de 3h, até 5 dias

  applyTheme(info.theme);
  startAnimation(info.theme);

  // Cidade
  const label = cityInfo.state
    ? `${cityInfo.name}, ${cityInfo.state}`
    : `${cityInfo.name}, ${cityInfo.country}`;
  document.getElementById('cityLabel').textContent     = label;
  document.getElementById('conditionText').textContent =
    cur.weather[0].description.replace(/^\w/, c => c.toUpperCase());

  // Ícone principal
  document.getElementById('weatherIcon').innerHTML = `<i class="bi ${info.iconClass}"></i>`;

  // Temperatura
  document.getElementById('tempMain').textContent  = `${fmt(cur.main.temp)}°`;
  document.getElementById('feelsLike').textContent = `Sensação: ${fmt(cur.main.feels_like)}°C`;

  // Hi/Lo do dia atual
  document.getElementById('tempMax').textContent = fmt(cur.main.temp_max);
  document.getElementById('tempMin').textContent = fmt(cur.main.temp_min);

  // Stats
  document.getElementById('humidity').textContent   = `${cur.main.humidity}%`;
  document.getElementById('wind').textContent       = `${fmt(cur.wind.speed * 3.6)} km/h`;
  document.getElementById('visibility').textContent = cur.visibility != null
    ? `${fmt(cur.visibility / 1000, 1)} km` : '--';
  document.getElementById('pressure').textContent   = `${cur.main.pressure} hPa`;

  // Previsão horária — próximos 8 intervalos de 3h (= 24h)
  const hourlyRow = document.getElementById('hourlyRow');
  hourlyRow.innerHTML = '';
  list.slice(0, 8).forEach((h, idx) => {
    const isNow  = idx === 0;
    const hInfo  = owmInfo(h.weather[0].id, 1);
    const rain   = h.pop != null ? Math.round(h.pop * 100) : 0;
    const card   = document.createElement('div');
    card.className = `hour-card${isNow ? ' now' : ''}`;
    card.innerHTML = `
      <div class="hour-time">${isNow ? 'Agora' : fmtHour(h.dt)}</div>
      <div class="hour-icon"><i class="bi ${hInfo.iconClass}"></i></div>
      <div class="hour-temp">${fmt(h.main.temp)}°</div>
      ${rain > 10 ? `<div class="hour-rain"><i class="bi bi-droplet-fill"></i> ${rain}%</div>` : ''}
    `;
    hourlyRow.appendChild(card);
  });

  // Previsão diária — agrupa os intervalos de 3h por dia
  const dailyMap = {};
  list.forEach(h => {
    const day = new Date(h.dt * 1000).toLocaleDateString('pt-BR');
    if (!dailyMap[day]) dailyMap[day] = [];
    dailyMap[day].push(h);
  });

  const dailyList = document.getElementById('dailyList');
  dailyList.innerHTML = '';
  Object.entries(dailyMap).slice(0, 5).forEach(([, entries]) => {
    const temps  = entries.map(e => e.main.temp);
    const mid    = entries[Math.floor(entries.length / 2)];
    const dInfo  = owmInfo(mid.weather[0].id, 1);
    const row    = document.createElement('div');
    row.className = 'day-row';
    row.innerHTML = `
      <div class="day-name">${fmtDayName(entries[0].dt)}</div>
      <div class="day-icon"><i class="bi ${dInfo.iconClass}"></i></div>
      <div class="day-desc">${mid.weather[0].description.replace(/^\w/, c => c.toUpperCase())}</div>
      <div>
        <span class="day-hi">${fmt(Math.max(...temps))}°</span>
        <span class="day-lo">${fmt(Math.min(...temps))}°</span>
      </div>
    `;
    dailyList.appendChild(row);
  });

  // Nascer/Pôr do sol
  document.getElementById('sunrise').textContent = fmtTime(cur.sys.sunrise);
  document.getElementById('sunset').textContent  = fmtTime(cur.sys.sunset);

  // Atualizado em
  document.getElementById('updatedAt').textContent =
    `Atualizado: ${now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;

  document.getElementById('weatherCard').style.display = '';
  document.getElementById('errorMsg').classList.add('d-none');
}


// BUSCA 

async function search(cityName) {
  const errorEl = document.getElementById('errorMsg');
  errorEl.classList.add('d-none');

  document.getElementById('weatherCard').innerHTML = `
    <div class="spinner-wrap">
      <div class="spinner-border text-light" style="width:2rem;height:2rem;" role="status"></div>
      <div class="mt-2" style="color:rgba(255,255,255,0.45);font-size:0.85rem;">Buscando dados...</div>
    </div>`;

  try {
    const cityInfo = await geocode(cityName);
    const data     = await fetchWeather(cityInfo.lat, cityInfo.lon);
    rebuildCard();
    renderWeather(data, cityInfo);
  } catch (e) {
    rebuildCard();
    errorEl.classList.remove('d-none');
  }
}

// Reconstrói o card de clima para o estado inicial (antes de renderizar os dados) — útil para mostrar o spinner de loading e limpar dados antigos em caso de erro

function rebuildCard() {
  document.getElementById('weatherCard').innerHTML = `
    <div class="d-flex justify-content-between align-items-start mb-3">
      <div>
        <div class="city-label" id="cityLabel">--</div>
        <div class="condition-text" id="conditionText">--</div>
      </div>
      <div class="weather-icon-main" id="weatherIcon"><i class="bi bi-thermometer-half"></i></div>
    </div>
    <div class="temp-main" id="tempMain">--°</div>
    <div class="feels-like mb-3" id="feelsLike">Sensação: --°C</div>
    <div class="d-flex gap-3 mb-4">
      <span class="hilo"><i class="bi bi-arrow-up text-warning"></i> <span id="tempMax">--</span>°</span>
      <span class="hilo"><i class="bi bi-arrow-down" style="color:#7ab3d4"></i> <span id="tempMin">--</span>°</span>
    </div>
    <div class="row g-2 mb-4">
      <div class="col-3"><div class="stat-card text-center"><div class="stat-label"><i class="bi bi-droplet-half"></i> Umidade</div><div class="stat-val" id="humidity">--%</div></div></div>
      <div class="col-3"><div class="stat-card text-center"><div class="stat-label"><i class="bi bi-wind"></i> Vento</div><div class="stat-val" id="wind">-- km/h</div></div></div>
      <div class="col-3"><div class="stat-card text-center"><div class="stat-label"><i class="bi bi-eye"></i> Visib.</div><div class="stat-val" id="visibility">-- km</div></div></div>
      <div class="col-3"><div class="stat-card text-center"><div class="stat-label"><i class="bi bi-speedometer2"></i> Pressão</div><div class="stat-val" id="pressure">-- hPa</div></div></div>
    </div>
    <div class="section-title mb-2"><i class="bi bi-clock"></i> Próximas horas</div>
    <div class="hourly-scroll d-flex gap-2 mb-4" id="hourlyRow"></div>
    <div class="section-title mb-2"><i class="bi bi-calendar3"></i> Próximos 7 dias</div>
    <div id="dailyList" class="daily-list"></div>
    <div class="row g-2 mt-3">
      <div class="col-6"><div class="stat-card text-center"><div class="stat-label"><i class="bi bi-sunrise"></i> Nascer do sol</div><div class="stat-val" id="sunrise">--:--</div></div></div>
      <div class="col-6"><div class="stat-card text-center"><div class="stat-label"><i class="bi bi-sunset"></i> Pôr do sol</div><div class="stat-val" id="sunset">--:--</div></div></div>
    </div>
    <div class="updated-at mt-3" id="updatedAt"></div>
  `;
}


// EVENTOS

document.getElementById('searchBtn').addEventListener('click', () => {
  const val = document.getElementById('cityInput').value.trim();
  if (val) search(val);
});

document.getElementById('cityInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    const val = e.target.value.trim();
    if (val) search(val);
  }
});


// INICIALIZAR

(async () => {
  applyTheme('sunny');
  startAnimation('sunny');
  await search('Maceió');
})();