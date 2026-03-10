FROM node:iron-trixie-slim

ENV MONGO_DB_USERNAME=prince \
    MONGO_DB_PASSWORD=Pri2599

WORKDIR /home/app

COPY package*.json .
RUN npm install
COPY . .

CMD [ "node", "src/server.js" ]
