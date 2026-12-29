import type fs from 'node:fs';
import * as td from 'testdouble';
import { afterEach, beforeEach, expect, test } from 'vitest';
import type { FileOperations } from '../../src/provider/file-system/file-operations.js';
import { FileSystem } from '../../src/provider/file-system/file-system.js';
import type { Zip } from '../../src/provider/file-system/zip.js';

const patterns = ['foo', 'bar', 'baz'];
let fileOperations: FileOperations;
let zip: Zip;
let stream: fs.WriteStream;
let fileSystem: FileSystem;

beforeEach(() => {
  fileOperations = td.object<FileOperations>();
  zip = td.object<Zip>();
  stream = td.object<fs.WriteStream>();
  fileSystem = new FileSystem(fileOperations, zip);
});

afterEach(() => {
  td.reset();
});

test('creates directories', async () => {
  await fileSystem.mkdir('foo');

  td.verify(fileOperations.mkdir('foo'));
});

test('waits for directory creation to finish', async () => {
  td.when(fileOperations.mkdir('foo')).thenReject(new Error('boom'));

  await expect(fileSystem.mkdir('foo')).rejects.toThrow('boom');
});

test('remove files/directories', async () => {
  await fileSystem.rm(...patterns);

  td.verify(fileOperations.rm(patterns));
});

test('builds zip file', async () => {
  const destination = 'dist/qux.zip';
  td.when(fileOperations.dirname(destination)).thenReturn('dist');
  td.when(fileOperations.writeStream(destination)).thenReturn<fs.WriteStream>(
    stream
  );

  await fileSystem.zip(destination, patterns, 'cwd');

  td.verify(zip.zip(stream, patterns, 'cwd'));
});

test('creates the zip file directory before writing the zip file', async () => {
  const destination = 'dist/qux.zip';
  let directoryCreated: () => void = () => {};
  td.when(fileOperations.dirname(destination)).thenReturn('dist');
  td.when(fileOperations.mkdir('dist')).thenReturn(
    new Promise<string>((resolve) => {
      directoryCreated = () => resolve('dist');
    })
  );
  td.when(fileOperations.writeStream(destination)).thenReturn<fs.WriteStream>(
    stream
  );

  const zipping = fileSystem.zip(destination, patterns, 'cwd');
  await Promise.resolve();

  expect(td.explain(fileOperations.writeStream).callCount).toBe(0);

  directoryCreated();
  await zipping;

  td.verify(zip.zip(stream, patterns, 'cwd'));
});

test('builds a file system object', () => {
  expect(FileSystem.build()).instanceOf(FileSystem);
});
