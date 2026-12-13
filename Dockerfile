FROM node:16-alpine

RUN mkdir -p /eluna-ts && chown -R node:node /eluna-ts

USER node
WORKDIR /eluna-ts

COPY --chown=node:node package.json package-lock.json ./
COPY --chown=node:node deps/ ./deps/

RUN npm ci

COPY --chown=node:node . .

RUN touch /eluna-ts/modules/index.ts
