const { createApp } = require('../server/dist/src/create-app');

let handler;

module.exports = async (req, res) => {
    if (!handler) {
        const app = await createApp();
        await app.init();
        handler = app.getHttpAdapter().getInstance();
    }

    return handler(req, res);
};
