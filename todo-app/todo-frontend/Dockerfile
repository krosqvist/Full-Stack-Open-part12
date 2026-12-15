FROM node:24 AS build

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm ci

COPY . .

ENV VITE_BACKEND_URL=/api

RUN npm run build

FROM node:24 AS production

WORKDIR /usr/src/app

RUN npm install -g serve

COPY --from=build /usr/src/app/dist ./dist

CMD ["serve", "-s", "dist", "-l", "5173"]
