const { join } = require('path');
const { loadFilesSync } = require('@graphql-tools/load-files');
const { merge } = require('@graphql-tools/merge');
const { mergeTypeDefs, mergeResolvers } = require('@graphql-tools/merge');
const { makeExecutableSchema } = require('@graphql-tools/schema');

const allTypes = loadFilesSync(join(__dirname, 'graphql', 'modules', '**', '*.gql'));
const allResolvers = loadFilesSync(join(__dirname, 'graphql', 'modules', '**', '*.resolver.js'));

const schema = makeExecutableSchema({
    typeDefs: mergeTypeDefs(allTypes),
    resolvers: mergeResolvers(allResolvers)
});

module.exports = { schema };