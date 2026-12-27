try {
  process.loadEnvFile(new URL('./.env', import.meta.url));
} catch (err) {
  console.warn('.env not loaded:', err.message);
}