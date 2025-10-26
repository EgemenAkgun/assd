import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const gs = await prisma.team.upsert({
    where: { slug: 'galatasaray' },
    update: {},
    create: { name: 'Galatasaray', slug: 'galatasaray' },
  });

  const fb = await prisma.team.upsert({
    where: { slug: 'fenerbahce' },
    update: {},
    create: { name: 'Fenerbahçe', slug: 'fenerbahce' },
  });

  await prisma.article.create({
    data: {
      title: 'Derbi Öncesi Son Durum',
      content: 'Derbi öncesi takımlardan son haberler...',
      summary: 'Galatasaray ve Fenerbahçe arasındaki derbi öncesi son durumlar...',
      slug: 'derbi-oncesi-son-durum', // slug eklendi
      publishedAt: new Date(), // publishedAt eklendi
      teamId: gs.id,
      tags: {
        create: [{ tag: { create: { name: 'derbi', slug: 'derbi' } } }],
      },
    },
  });

  await prisma.video.create({
    data: {
      title: 'Maç Özeti',
      url: 's3://bucket/video.mp4',
      slug: 'mac-ozeti', // slug eklendi
      duration: 300, // duration eklendi
      thumbnail: 's3://bucket/thumb.jpg', // thumbnail eklendi
      teamId: fb.id,
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });











