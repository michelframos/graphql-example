const db = require('../../../database/index');

module.exports = {
    Query: {
        // Lista todos os contatos
        contacts: async () => await db('contacts').select('*'),

        // Busca um contato pelo id
        contact: async (_, { id }) => {
            return await db('contacts').where('id', id).first();
        },
    },

    Mutation: {
        // Recebe o input completo com os dados de Contacts + Phones + Addresses
        addContact: async (_, { input }) => {
            const { name, phones = [], addresses = [] } = input;

            return await db.transaction(async (transacton) => {
                // Insere o contato e obtém o id recém gerado na tabela
                const [contactId] = await transacton('contacts').insert({ name });

                // Insere os telefones para o id do contato recém cadastrado
                if (phones.length > 0) {
                    const phonesWithContactId = phones.map((phone) => ({
                        ...phone,
                        contact_id: contactId,
                    }));
                    await transacton('phones').insert(phonesWithContactId);
                }

                // Insere os endereços para o id do contato recém cadastrado
                if (addresses.length > 0) {
                    const addressesWithContactId = addresses.map((address) => ({
                        ...address,
                        contact_id: contactId,
                    }));
                    await transacton('address').insert(addressesWithContactId);
                }

                // Retorna o contato recém criado (com id)
                return await transacton('contacts').where('id', contactId).first();
            });
        },

        // Atualiza dados do contato (somente name por enquanto)
        editContact: async (_, { id, input }) => {
            const { name } = input;
            await db('contacts').where('id', id).update({ name });
            return await db('contacts').where('id', id).first();
        },

        // Remove o contato (phones e address são removidos via CASCADE)
        deleteContact: async (_, { id }) => {
            const deleted = await db('contacts').where('id', id).delete();
            return deleted > 0;
        },
    },

    // Resolvers de campo: buscam os relacionamentos quando solicitados na query
    Contact: {
        phones: async (contact) =>
            await db('phones').where('contact_id', contact.id).select('*'),

        addresses: async (contact) =>
            await db('address').where('contact_id', contact.id).select('*'),
    },
};