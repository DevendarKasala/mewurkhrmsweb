export const TEST_CONFIG = {
  baseURL: process.env.BASE_URL || 'https://qa-portal.mewurk.com/',
  loginPageURL: '/login',
  validUser: {
    username: process.env.TEST_USERNAME || 'admin@gvk.com',
    password: process.env.TEST_PASSWORD || 'Mewurk@1234',
  },
};