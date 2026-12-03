import { readDump } from '../util';

// vConsole can emit this warning between lines of the JSON dump.
const luaMemoryWarning =
  /^[ \t]*LUA Memory usage warning: The VM has hit a new high usage of [\d,]+ bytes\.[ \t]*\r?$/gm;

function readVScriptDump(name: string): Dump {
  return JSON.parse(readDump(name).replace(luaMemoryWarning, ''));
}

export const serverDump = readVScriptDump('script_reload');
export const clientDump = readVScriptDump('cl_script_reload');

export type Dump = (DumpConstant | DumpClass | DumpFunction)[];

export interface DumpConstant {
  kind: 'constant';
  name: string;
  value: number;
  enum?: string;
  description?: string;
}

export interface DumpClass {
  kind: 'class';
  name: string;
  members: DumpMethod[];
  extend?: string;
  instance?: string;
}

export interface DumpMethod {
  name: string;
  description?: string;
  args: { name?: string; type: string }[];
  returns: string;
}

export interface DumpFunction extends DumpMethod {
  kind: 'function';
}
