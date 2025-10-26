import { Worker, Queue } from 'bullmq';
import Redis from 'ioredis';
import pino from 'pino';

const logger = pino();
const connection = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

const queueName = 'transcription';

// Minimal processor that logs jobs; replace with real integration later
const worker = new Worker(
  queueName,
  async job => {
    logger.info({ id: job.id, name: job.name }, 'Processing job');
    return { ok: true };
  },
  { connection }
);

worker.on('completed', job => logger.info({ id: job.id }, 'Job completed'));
worker.on('failed', (job, err) => logger.error({ id: job?.id, err }, 'Job failed'));

// Create queue if needed (for local testing / enqueuing stubs)
export const queue = new Queue(queueName, { connection });

logger.info('Worker started');



