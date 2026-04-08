# Stage 1: Build
FROM node:18-alpine AS build
WORKDIR /app

# Copier package files
COPY package*.json ./
    RUN npm install --silent
COPY . .
RUN npm run build

# Stage 2: Runtime avec Nginx
FROM nginx:alpine
WORKDIR /usr/share/nginx/html

# Copier les fichiers buildés
COPY --from=build /app/build .

# Copier la configuration Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Exposer le port
EXPOSE 80

# Healthcheck
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost/health || exit 1

CMD ["nginx", "-g", "daemon off;"]
