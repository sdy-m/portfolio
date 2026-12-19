// Same-origin in production: the reverse proxy forwards /api to the Spring Boot service.
export const environment = {
  production: true,
  apiUrl: '/api',
  staticContent: false,
  adminEnabled: true
};
