//apps Cerebro del proyecto, es el encargado de orquestar los diferentes módulos y plugins que se van a utilizar en la aplicación
require('dotenv').config()
const fastify = require('fastify')({ logger: true }) //Crea la instancia del servidor.

fastify.register(require('@fastify/cors'))

fastify.register(require('./plugins/jwt')) //Registra funcionalidades extra (plugins).

fastify.register(require('./modules/auth/routes'), { prefix: '/auth' }) //"Todo lo que esté en auth/routes va a empezar con /auth"
fastify.register(require('./modules/notes/routes'), { prefix: '/notes' })

module.exports = fastify