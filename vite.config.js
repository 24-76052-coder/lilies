export default ({ command }) => ({
  base: command === 'build' && process.env.GITHUB_ACTIONS === 'true' ? '/lilies/' : '/',
  server: {
    open: '/lilies.html',
  },
  build: {
    rollupOptions: {
      input: ['index.html', 'lilies.html'],
    },
  },
});
