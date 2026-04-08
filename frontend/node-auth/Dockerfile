# Etapa 1: Node runtime
FROM node:20-alpine

# Directori de treball dins el contenidor
WORKDIR /app

# Copiem els fitxers de dependències
COPY package*.json ./

# Instal·lem dependències
RUN npm install --silent

# Copiem la resta del projecte
COPY . .

# Exposem el port que usa server.js
EXPOSE 3000

# Comanda per arrencar el servidor
CMD ["node", "server.js"]

ENV NODE_ENV=docker
