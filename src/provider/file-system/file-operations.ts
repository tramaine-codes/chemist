import fs from 'node:fs';
import { basename, dirname } from 'node:path';
import { deleteAsync } from 'del';
import { makeDirectory } from 'make-dir';

export class FileOperations {
  rm = async (patterns: ReadonlyArray<string>) => await deleteAsync(patterns);

  mkdir = async (path: string) => await makeDirectory(path);

  writeStream = (path: string) => fs.createWriteStream(path);

  basename = (path: string) => basename(path);

  dirname = (path: string) => dirname(path);
}
