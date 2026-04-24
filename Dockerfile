FROM node:16.14-alpine

WORKDIR /AuthService

COPY package*.json ./

RUN npm install

COPY /dist ./

EXPOSE 3000

CMD ["npm", "start"]









