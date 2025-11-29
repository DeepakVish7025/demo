const { createClient }  = require('redis');

const client = createClient({
    username: 'default',
    password: process.env.REDIS_PASS,
    socket: {
        host: 'redis-16106.crce219.us-east-1-4.ec2.cloud.redislabs.com',
        port: 16106
    }
});

module.exports = client;


