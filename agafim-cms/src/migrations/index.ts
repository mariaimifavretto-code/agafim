import * as migration_20260319_235902_init from './20260319_235902_init';
import * as migration_20260514_010206 from './20260514_010206';

export const migrations = [
  {
    up: migration_20260319_235902_init.up,
    down: migration_20260319_235902_init.down,
    name: '20260319_235902_init',
  },
  {
    up: migration_20260514_010206.up,
    down: migration_20260514_010206.down,
    name: '20260514_010206'
  },
];
