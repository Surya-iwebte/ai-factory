const fs = require('fs');
const path = require('path');

describe('HEALTHCHECK.md', () => {
  const filePath = path.join(__dirname, '..', 'HEALTHCHECK.md');

  it('should exist, contain 3-5 lines, include the curl command, and state the HTTP 200 response.', () => {
    const content = fs.readFileSync(filePath, 'utf8');
    const lines = content.split('\n');
    expect(fs.existsSync(filePath)).toBe(true);
    expect(lines.length).toBeGreaterThanOrEqual(3);
    expect(lines.length).toBeLessThanOrEqual(5);
    expect(content).toContain('curl localhost:3000/health');
    expect(content).toContain('HTTP 200');
  });
});