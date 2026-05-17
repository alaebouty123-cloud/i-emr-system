FROM node:20-alpine

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm pkg get name && npm install

COPY . .
RUN npm pkg get name

EXPOSE 3000

CMD ["npm", "run", "dev"]
