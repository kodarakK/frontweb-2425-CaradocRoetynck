export default {
  cors: {
    origins: ['https://ccr-frontend-website.onrender.com', 'https://ccr-duikapp-api.onrender.com'],
  },
  auth: {
    jwt: {
      expirationInterval: 60 * 60,
      secret: "eenveeltemoeilijksecretomteradenanderswordtdesitegehackdtersjfkd;las",
    },
  },
  
};
