## .env Örnekleri

### API (`apps/api`)
```
PORT=3001
DATABASE_URL=postgresql://app:app@postgres:5432/sports
REDIS_URL=redis://redis:6379
MEILI_URL=http://meilisearch:7700
MEILI_MASTER_KEY=devkey
MINIO_ENDPOINT=minio
MINIO_ACCESS_KEY=minio
MINIO_SECRET_KEY=minio12345
NLP_BASE_URL=http://nlp:8000
```

### Web (`apps/web`)
```
PORT=3000
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### Worker (`apps/worker`)
```
REDIS_URL=redis://localhost:6379
API_URL=http://localhost:3001
NLP_BASE_URL=http://localhost:8000
```

### NLP (`services/nlp`)
```
PORT=8000
```













