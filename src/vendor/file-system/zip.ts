import type fs from 'node:fs';
import { type Archiver, ZipArchive } from 'archiver';

export class Zip {
  zip = async (
    stream: fs.WriteStream,
    patterns: ReadonlyArray<string>,
    cwd: string
  ) => {
    const archive = new ZipArchive();

    archive.pipe(stream);
    patterns.forEach((pattern) => {
      archive.glob(pattern, { cwd });
    });

    await this.finalize(archive, stream);
  };

  private finalize = async (archive: Archiver, stream: fs.WriteStream) => {
    const handler = new Promise<void>((resolve) => {
      stream.on('close', () => {
        resolve();
      });
    });

    await archive.finalize();
    await handler;
  };
}
