#!/usr/bin/env node

import pkg from '../package.json' with { type : 'json' };
import {
	run
} from '../cli/index.js';

// - - - - - - - - - - - - - - - - - - - - - - - - - - - -

process.exitCode = await run(process.argv.slice(2), process.stdout, process.stderr, {
	version : pkg.version
});
