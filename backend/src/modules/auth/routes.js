//Acá están las rutas de autenticación: registro y login. Es un módulo independiente que se encarga de todo lo relacionado con la autenticación de usuarios.
const bcrypt = require('bcrypt')
const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

module.exports = async function (fastify) {
  //Registro de usuario
  fastify.post('/register', async (request, reply) => {
    const { email, password } = request.body

    const existingUser = await prisma.user.findUnique({ where: { email } })
    if (existingUser) {
      return reply.code(400).send({ message: 'User already exists' })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await prisma.user.create({
      data: { email, password: hashedPassword }
    })

    return { id: user.id, email: user.email }
  })
  
//Login de usuario
  fastify.post('/login', async (request, reply) => {
    const { email, password } = request.body

    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) return reply.code(401).send({ message: 'Invalid credentials' })

    const valid = await bcrypt.compare(password, user.password)
    if (!valid) return reply.code(401).send({ message: 'Invalid credentials' })

    const token = fastify.jwt.sign({ id: user.id })

    return { token }
  })
}