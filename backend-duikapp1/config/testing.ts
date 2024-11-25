export default {
  log: {
    level: 'silly',
    disabled: false,
  },
  cors: {
    origins: ['http://localhost:5173'],
    maxAge: 3 * 60 * 60,
  },
  auth: {
    maxDelay: 5000,
    jwt: {
      audience: 'duikapp.hogent.be',
      issuer: 'duikapp.hogent.be',
      expirationInterval: 60 * 60,
      secret: 'eenveeltemoeilijksecretomteraden',
    },
    argon: {
      hashLength: 32,
      timeCost: 6,
      memoryCost: 2 ** 17,
    },
  },
};
