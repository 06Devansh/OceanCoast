import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  await prisma.volunteer.create({
    data: {
      name: 'Devansh Porwal',
      points: 12000,
      level: 15,
      eventsAttended: 45,
      wasteCollected: 1234.5,
      rank: 1,
      badges: { create: [{ name: 'Eco Warrior' }] }
    }
  })

  await prisma.volunteer.create({
    data: {
      name: 'Sneha Gupta',
      points: 9800,
      level: 12,
      eventsAttended: 38,
      wasteCollected: 987.2,
      rank: 2,
      badges: { create: [{ name: 'Ocean Protector' }] }
    }
  })

  await prisma.event.create({
    data: {
      title: 'Marine Drive Cleanup',
      date: new Date(),
      time: '09:00',
      location: 'Marine Drive, Mumbai',
      volunteers: 25,
      maxVolunteers: 50,
      description: 'Community beach cleanup event.',
      status: 'upcoming',
      tools: { create: [{ name: 'Gloves' }, { name: 'Trash Bags' }, { name: 'Grabbers' }] }
    }
  })

  await prisma.event.create({
    data: {
      title: 'Juhu Beach Awareness Drive',
      date: new Date(Date.now() + 86400000),
      time: '16:00',
      location: 'Juhu Beach, Mumbai',
      volunteers: 10,
      maxVolunteers: 40,
      description: 'Spreading awareness about ocean pollution.',
      status: 'upcoming',
      tools: { create: [{ name: 'Flyers' }, { name: 'Banners' }] }
    }
  })

  const v = await prisma.volunteer.findFirst()
  if (v) {
    await prisma.wasteRecord.create({
      data: {
        type: 'Plastic Bottles',
        quantity: 120,
        weight: 35.4,
        location: 'Marine Drive',
        date: new Date(),
        volunteerId: v.id
      }
    })
  }

  console.log('Seed data inserted')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
