#!/usr/bin/env node
// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import {runCli} from './runCli.js';

function flushAndExit(stream: NodeJS.WriteStream, output: string, code: number): void {
  stream.write(`${output}\n`, () => process.exit(code));
}

try {
  const result = runCli(process.argv.slice(2));
  flushAndExit(process.stdout, 'text' in result ? result.text : JSON.stringify(result.json), 0);
} catch (error) {
  flushAndExit(process.stderr, error instanceof Error ? error.message : String(error), 1);
}
