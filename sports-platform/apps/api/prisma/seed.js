const { PrismaClient } = require('@prisma/client');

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
      slug: 'derbi-oncesi-son-durum',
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
      slug: 'mac-ozeti',
      duration: 300,
      thumbnail: 's3://bucket/thumb.jpg',
      teamId: fb.id,
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
    // eslint-disable-next-line no-process-exit
    process.exit(0);
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    // eslint-disable-next-line no-process-exit
    process.exit(1);
  });







