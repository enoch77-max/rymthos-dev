import { createServer } from 'vite';
import assert from 'node:assert';

console.log('Testing Vite server with Markdown Content Negotiation over HTTP...');

const server = await createServer({
  server: { port: 5179 },
});
await server.listen();

try {
  const address = server.httpServer?.address();
  const port = typeof address === 'object' && address ? address.port : 5179;
  const baseUrl = `http://localhost:${port}`;

  // Test 1: Standard browser GET /
  console.log(`1. Requesting GET / with standard browser headers to ${baseUrl}...`);
  const browserRes = await fetch(`${baseUrl}/`, {
    headers: {
      Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    },
  });
  assert.strictEqual(browserRes.status, 200);
  const browserType = browserRes.headers.get('content-type') || '';
  assert(browserType.includes('text/html'), `Expected text/html, got ${browserType}`);
  const browserHtml = await browserRes.text();
  assert(browserHtml.includes('<div id="root">'), 'Expected root div in HTML');
  console.log('   ✓ Standard browser request returned HTML');

  // Test 2: Agent GET / with Accept: text/markdown
  console.log('2. Requesting GET / with Accept: text/markdown...');
  const agentRes = await fetch(`${baseUrl}/`, {
    headers: {
      Accept: 'text/markdown, text/html;q=0.8',
    },
  });
  assert.strictEqual(agentRes.status, 200);
  const agentType = agentRes.headers.get('content-type') || '';
  assert(agentType.includes('text/markdown'), `Expected text/markdown, got ${agentType}`);
  assert.strictEqual(agentRes.headers.get('vary'), 'Accept');
  assert(agentRes.headers.has('x-markdown-tokens'), 'Expected x-markdown-tokens header');
  assert.strictEqual(
    agentRes.headers.get('content-signal'),
    'search=yes, ai-input=yes, ai-train=no'
  );
  const agentMd = await agentRes.text();
  assert(agentMd.startsWith('---'), 'Markdown should begin with YAML frontmatter');
  assert(
    agentMd.includes('# Rymthos Dev — We Build Software That Delivers'),
    'Markdown should contain title'
  );
  console.log(
    '   ✓ Agent request returned pure Markdown with x-markdown-tokens: ' +
      agentRes.headers.get('x-markdown-tokens')
  );

  // Test 3: Agent GET /services with Accept: text/markdown
  console.log('3. Requesting GET /services with Accept: text/markdown...');
  const servicesRes = await fetch(`${baseUrl}/services`, {
    headers: {
      Accept: 'text/markdown',
    },
  });
  assert.strictEqual(servicesRes.status, 200);
  const servicesType = servicesRes.headers.get('content-type') || '';
  assert(servicesType.includes('text/markdown'), `Expected text/markdown, got ${servicesType}`);
  const servicesMd = await servicesRes.text();
  assert(servicesMd.includes('SVC-01'), 'Services markdown should contain SVC-01');
  console.log('   ✓ Services markdown returned pure Markdown with code SVC-01');

  // Test 4: Direct GET /llms.txt
  console.log('4. Requesting direct GET /llms.txt...');
  const llmsRes = await fetch(`${baseUrl}/llms.txt`);
  assert.strictEqual(llmsRes.status, 200);
  const llmsContent = await llmsRes.text();
  assert(llmsContent.includes('# Rymthos Dev'));
  console.log('   ✓ Direct /llms.txt returned correctly');

  console.log('\nAll Vite HTTP tests passed successfully!');
} finally {
  await server.close();
}
