#  Previsão do tempo 

App de previsão do tempo com interface minimalista, animações em canvas e tema dinâmico baseado na condição climática atual.

![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![OpenWeatherMap](https://img.shields.io/badge/OpenWeatherMap-API-orange?style=flat)

---

## ✨ Funcionalidades

- **Busca por cidade** com geocoding via OpenWeatherMap
- **Dados atuais** — temperatura, sensação térmica, umidade, vento, pressão e visibilidade
- **Previsão horária** — próximas 24h em intervalos de 3h
- **Previsão de 5 dias** — máxima, mínima e condição de cada dia
- **Nascer e pôr do sol** do dia atual
- **Tema dinâmico** — gradiente de fundo muda conforme o clima (sol, chuva, tempestade, neve, neblina, noite)
- **Canvas animado** — partículas de chuva, neve, estrelas piscando, relâmpagos e raios de sol
- **Ícones Bootstrap** — sem emojis, visual consistente em todos os dispositivos
- **Responsivo** — adaptado para mobile, tablet e desktop

---

## 🛠️ Tecnologias

| Tecnologia | Uso |
|---|---|
| HTML5 + CSS3 | Estrutura e estilo |
| JavaScript (Vanilla) | Lógica, animações e integração com API |
| Bootstrap 5 | Grid e componentes base |
| Bootstrap Icons | Ícones de clima e UI |
| Canvas API | Animações de partículas e fundo |
| OpenWeatherMap API | Dados meteorológicos |

---

## 🔌 APIs utilizadas

O app usa dois endpoints gratuitos da [OpenWeatherMap](https://openweathermap.org/api):

- **Geocoding** — converte nome de cidade em coordenadas  
  `GET /geo/1.0/direct`

- **Tempo atual**  
  `GET /data/2.5/weather`

- **Previsão 5 dias / 3h**  
  `GET /data/2.5/forecast`

> ⚠️ É necessária uma chave de API gratuita. Crie a sua em [openweathermap.org](https://home.openweathermap.org/users/sign_up).

---

## 🚀 Como usar

1. Clone o repositório:
   ```bash
   git clone https://github.com/seu-usuario/weather-app.git
   cd weather-app
   ```

2. Abra o arquivo `script.js` e substitua a chave da API:
   ```js
   const OWM_KEY = 'sua_chave_aqui';
   ```

3. Abra o `index.html` no navegador — não precisa de servidor.

---

## 📁 Estrutura

```
weather-app/
├── index.html      # Estrutura da página
├── style.css       # Estilos e temas
└── script.js       # Lógica, animações e integração com API
```

---

## 🎨 Temas

| Condição | Tema | Animação |
|---|---|---|
| Céu limpo (dia) | Azul | Raios de sol suaves |
| Céu limpo (noite) | Azul escuro | Estrelas piscando |
| Nublado | Cinza azulado | Fundo estático |
| Chuva | Azul escuro | Partículas de chuva |
| Tempestade | Quase preto | Chuva + relâmpagos |
| Neve | Azul acinzentado | Flocos de neve |
| Neblina | Cinza escuro | Camadas de névoa |

---

## 📸 Preview

> _Adicione aqui um screenshot ou GIF do app em funcionamento._

---

## 📄 Licença

MIT — fique à vontade para usar, modificar e distribuir.