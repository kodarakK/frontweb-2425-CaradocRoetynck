"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
process.env.NODE_CONFIG = JSON.stringify({
    env: 'development',
});
const password_1 = require("./password");
async function main() {
    const password = 'verydifficult';
    const wrongPassword = 'verywrong';
    console.log('The password:', password);
    const hash = await (0, password_1.hashPassword)(password);
    console.log('The hash:', hash);
    let valid = await (0, password_1.verifyPassword)(password, hash);
    console.log('The password', password, 'is', valid ? 'valid' : 'incorrect');
    console.log('');
    valid = await (0, password_1.verifyPassword)(wrongPassword, hash);
    console.log('The password', wrongPassword, 'is', valid ? 'valid' : 'incorrect');
}
main();
