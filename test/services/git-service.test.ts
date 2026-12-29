import * as td from 'testdouble';
import { afterEach, test } from 'vitest';
import type { GitGateway } from '../../src/infrastructure/git/git-gateway.js';
import { GitService } from '../../src/services/git-service.js';

const gateway = td.object<GitGateway>();

afterEach(() => {
  td.reset();
});

test('clones repo with branch and destination in gateway order', async () => {
  const url = 'foo';
  const destination = 'bar';
  const branch = 'baz';
  const gitService = new GitService(gateway);

  await gitService.clone(url, destination, branch);

  td.verify(gateway.clone(url, branch, destination));
});
