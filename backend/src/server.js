const env = require('./config/env')
const { connectDatabase, disconnectDatabase } = require('./config/database')
const app = require('./app')

const startServer = async () => {
    await connectDatabase()
    const server = app.listen(env.port, () => {
        console.log(`Server running on port ${env.port}`)
    })

    const shutdown = async () => {
        server.close()
        await disconnectDatabase()
        process.exit(0)
    }

    process.on('SIGINT', shutdown)
    process.on('SIGTERM', shutdown)
}

if (require.main === module) {
    startServer().catch((error) => {
        console.error(error)
        process.exit(1)
    })
}

module.exports = app
