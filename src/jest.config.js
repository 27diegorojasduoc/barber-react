export default {
  testEnvironment: 'jsdom', // Simula un navegador
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'], // Archivo que cargará antes de cada test
  moduleNameMapper: {
    '\\.(css|scss|jpg|png|svg)$': 'identity-obj-proxy', // Evita errores al importar CSS o imágenes
  },
};
