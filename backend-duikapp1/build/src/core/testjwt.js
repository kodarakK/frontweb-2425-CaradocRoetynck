"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
process.env.NODE_CONFIG = JSON.stringify({
    env: 'development',
});
const jwt_1 = require("./jwt");
function messWithPayload(jwt) {
    const [header, payload, signature] = jwt.split('.');
    const parsedPayload = JSON.parse(Buffer.from(payload, 'base64url').toString());
    parsedPayload.roles.push('admin');
    const newPayload = Buffer.from(JSON.stringify(parsedPayload), 'ascii').toString('base64url');
    return [header, newPayload, signature].join('.');
}
async function main() {
    const fakeUser = {
        id: 1,
        firstName: 'Thomas',
        lastName: 'Aelbrecht',
        email: 'thomas.aelbrecht@hogent.be',
        roles: ['user'],
        passwordHash: 'ongeldigehash',
    };
    const jwt = await (0, jwt_1.generateJWT)(fakeUser);
    console.log('The JWT:', jwt);
    let valid = await (0, jwt_1.verifyJWT)(jwt);
    console.log('This JWT is', valid ? 'valid' : 'incorrect');
    console.log('\n');
    const messedUpJwt = messWithPayload(jwt);
    console.log('Messed up JWT:', messedUpJwt);
    try {
        console.log('Verifying this JWT will throw an error:');
        valid = await (0, jwt_1.verifyJWT)(messedUpJwt);
    }
    catch (err) {
        console.log('We got an error:', err.message);
    }
}
main();
