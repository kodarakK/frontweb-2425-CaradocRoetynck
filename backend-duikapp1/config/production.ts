export default {
 cors: {
  origins: ['https://ccr-frontend-website.onrender.com']
 },
 auth: {
    jwt: {
      expirationInterval: 60 * 60,
    },
  },
};
