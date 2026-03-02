//Es el que arranca el servidor. Sin este archivo, el server no levanta.

const app = require('./app')

const start = async () => {
  try {
    await app.listen({ port: 3000 })
    console.log('Server running on http://localhost:3000')
  } catch (err) {
    app.log.error(err)
    process.exit(1)
  }
}

start()