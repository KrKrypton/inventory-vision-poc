FROM node:22-alpine AS runtime
WORKDIR /app

# Copiar dependencias
COPY package.json package-lock.json* ./
RUN npm ci

# Copiar código
COPY . .

# Variables de entorno
ENV HOST=0.0.0.0

# Comando para desarrollo por defecto
# Para producción se sobreescribe en docker-compose o al ejecutar
CMD ["npm", "run", "dev"]
