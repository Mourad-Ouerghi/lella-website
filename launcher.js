const { spawn } = require('node:child_process');
const { startServer } = require('./server');

const server = startServer(0);

server.on('listening', () => {
  const url = `http://localhost:${server.address().port}`;
  console.log('LELLA is ready. Keep this window open while using the site.');
  console.log('Close this window to stop the site.');

  if (process.env.LELLA_SKIP_BROWSER === '1') return;

  const browser = spawn('cmd.exe', ['/d', '/s', '/c', `start "" "${url}"`], {
    stdio: 'ignore',
    windowsHide: true,
  });
  browser.on('error', () => console.log(`Open ${url} in your browser.`));
  browser.unref();
});

server.on('error', (error) => {
  console.error(`Could not start LELLA: ${error.message}`);
  process.exitCode = 1;
});
