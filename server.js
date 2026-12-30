const { PeerServer } = require('peer');
const port = process.env.PORT || 9000;
PeerServer({ port, path: '/' });
console.log('PeerServer running on port ' + port);