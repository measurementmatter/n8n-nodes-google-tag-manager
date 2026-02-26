// This file ensures n8n can find and load your nodes and credentials
const { GoogleTagManager } = require('./dist/nodes/GoogleTagManager/GoogleTagManager.node.js');

module.exports = {
	nodeTypes: {
		GoogleTagManager: GoogleTagManager,
	},
	credentialTypes: {
		GoogleTagManagerApi: require('./dist/credentials/GoogleTagManagerApi.credentials.js').GoogleTagManagerApi,
	},
};
