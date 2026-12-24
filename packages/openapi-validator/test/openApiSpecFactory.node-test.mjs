import assert from 'node:assert/strict';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { tsImport } from 'tsx/esm/api';

const testDirectory = path.dirname(fileURLToPath(import.meta.url));
const fixture = (...parts) =>
  path.join(
    testDirectory,
    '../../common-test-resources/exampleOpenApiFiles',
    ...parts,
  );

const { makeApiSpec } = await import('../dist/index.mjs');
const { getMatchingServerUrlsAndServerBasePaths } = await tsImport(
  '../lib/utils/OpenApi3Spec.utils.ts',
  import.meta.url,
);

test('loads YAML and JSON OpenAPI specs', () => {
  const yamlSpec = makeApiSpec(fixture('valid/openapi3.yml'));
  const jsonSpec = makeApiSpec(fixture('valid/openapi3.json'));

  assert.ok(yamlSpec.paths().length > 0);
  assert.ok(jsonSpec.paths().length > 0);
});

test('rejects invalid YAML and JSON files', () => {
  assert.throws(
    () => makeApiSpec(fixture('invalid/fileFormat/invalidYamlFormat.yml')),
    /Invalid YAML or JSON:/,
  );
  assert.throws(
    () => makeApiSpec(fixture('invalid/fileFormat/invalidJsonFormat.json')),
    /Invalid YAML or JSON:/,
  );
});

test('matches numeric server variable values as URL strings', () => {
  const servers = [
    {
      url: '/v{version}',
      variables: { version: { default: 1, enum: [1, 2] } },
    },
  ];

  assert.deepEqual(
    getMatchingServerUrlsAndServerBasePaths(servers, '/v1/items'),
    [{ concreteUrl: '/v1', matchingBasePath: '/v1' }],
  );
  assert.deepEqual(
    getMatchingServerUrlsAndServerBasePaths(servers, '/v2/items'),
    [{ concreteUrl: '/v2', matchingBasePath: '/v2' }],
  );
});
