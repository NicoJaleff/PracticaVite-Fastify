const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

module.exports = async function (fastify) {

  fastify.get('/', { preHandler: [fastify.authenticate] }, async (request) => {
    return prisma.note.findMany({
      where: { userId: request.user.id }
    })
  })

  fastify.post('/', { preHandler: [fastify.authenticate] }, async (request) => {
    const { title, content } = request.body

    return prisma.note.create({
      data: {
        title,
        content,
        userId: request.user.id
      }
    })
  })

  fastify.put('/:id', { preHandler: [fastify.authenticate] }, async (request) => {
    const { title, content } = request.body

    return prisma.note.update({
      where: { id: Number(request.params.id) },
      data: { title, content }
    })
  })

  fastify.delete('/:id', { preHandler: [fastify.authenticate] }, async (request) => {
    return prisma.note.delete({
      where: { id: Number(request.params.id) }
    })
  })
}