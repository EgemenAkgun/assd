FROM node:20-alpine
WORKDIR /app
COPY package.json pnpm-lock.yaml* ./
RUN corepack enable && corepack prepare pnpm@9.15.9 --activate && pnpm install --no-frozen-lockfile
COPY src ./src
CMD ["pnpm","start"]


