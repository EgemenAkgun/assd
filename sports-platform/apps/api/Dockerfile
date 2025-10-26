# apps/api/Dockerfile

FROM node:20-alpine AS deps
WORKDIR /app
RUN apk add --no-cache openssl
COPY package.json package-lock.json* ./ 
RUN npm install 

# Build aşamasını basitleştiriyoruz, sadece dosyaları kopyalayacak
FROM deps AS intermediate
WORKDIR /app
COPY tsconfig*.json ./
COPY nest-cli.json ./
COPY prisma ./prisma
COPY src ./src

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=development
RUN apk add --no-cache openssl
COPY --from=deps /app/node_modules ./node_modules 
COPY package.json ./package.json

# GELİŞTİRME MODU İÇİN GEREKLİ TÜM DOSYALARI intermediate aşamasından KOPYALA:
COPY --from=intermediate /app/prisma ./prisma
COPY --from=intermediate /app/src ./src
COPY --from=intermediate /app/tsconfig*.json ./
COPY --from=intermediate /app/nest-cli.json ./

EXPOSE 3002
# Çalıştırma komutu: NPM ile geliştirme modunda çalıştır
CMD ["npm", "run", "start:dev"]