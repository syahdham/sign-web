const MasterKeys = {
  development: {
    baseUrl: process.env.BASE_URL,
    hostUrl: process.env.HOST_URL
  },
  staging: {
    baseUrl: process.env.BASE_URL
  },
  production: {
    baseUrl: process.env.BASE_URL_PROD
  },
};

export { MasterKeys };
