FROM node:20-slim

WORKDIR /app

COPY NodeService/package*.json ./

RUN npm install --production

COPY NodeService/ .

EXPOSE 3000

CMD ["npm", "start"]