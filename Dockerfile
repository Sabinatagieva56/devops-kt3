FROM node:20-alpine

WORKDIR /app

# Сначала копируем только манифесты — для кэширования слоя с зависимостями
COPY package*.json ./

# ci — воспроизводимая установка строго по package-lock.json
RUN npm ci --only=production

# Копируем остальной код
COPY . .

# Не запускаем от root
USER node

EXPOSE 3000

CMD ["node", "server.js"]