const { ApolloServer } = require('@apollo/server');
const { startStandaloneServer } = require('@apollo/server/standalone');
const { schema } = require('./src/index');

const server = new ApolloServer({ schema });

async function start() {
    const { url } = await startStandaloneServer(server, {
        listen: { port: 5000 },
    });
    console.log(`🚀 Server ready at ${url}`);
}

start();