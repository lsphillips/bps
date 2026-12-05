#!/usr/bin/env node

import pkg from '../package.json' with { type : 'json' };
import {
	run
} from '../cli/index.js';

// - - - - - - - - - - - - - - - - - - - - - - - - - - - -

const {
	name,
	version
} = pkg;

process.exitCode = await run(process.argv.slice(2), process.stdout, process.stderr, {
	name,
	version
});
