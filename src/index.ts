import TelentirClient, { ObjectManager } from '@silyze/telentir-sdk';

const manager: ObjectManager = {
    apiBase: 'https://telentir.com/api',
    provider: 'telentir',
    apiKey: process.env.TELENTIR_API_KEY,
    remotes: [],
    servers: [],
    objectCache: {},
    keyResponseCache: {},
    relatedObjectsCache: {},
    fetch: async () => {},
    remoteName: 'default',
    stores: [],
    getRelatedObjects: async () => {},
    decryptRelatedObjects: async () => {},
    getKey: async () => {},
    insertKey: async () => {},
    getObject: async () => {},
    decryptObject: async () => {},
    patchKey: async () => {},
    deleteKey: async () => {},
    insertObject: async () => {},
    patchObject: async () => {},
    deleteObject: async () => {},
    decryptKey: async () => {},
    refreshRemotes: async () => {},
    refreshRoot: async () => {},
    currentServerNames: [],
    getCurrentServer: async () => {},
    serverManagerOf: async () => {},
    cacheObjectResponse: async () => {},
    publishObject: async () => {},
    unpublishObject: async () => {}
};
const config = {};
const client = new TelentirClient(manager, config);

export const getOrderStatus = async (orderId: string) => {
    try {
        const response = await client.getOrderStatus(orderId);
        console.log(`Order Status for ${orderId}:`, response);
    } catch (error) {
        console.error('Error retrieving order status:', error);
    }
};

getOrderStatus('12345');