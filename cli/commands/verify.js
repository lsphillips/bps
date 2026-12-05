import {
	parseArgs
} from 'node:util';
import manual from './manuals/verify.txt' with { type : 'text' };
import {
	readBinaryFile
} from '../file.js';
import {
	parse
} from '../../lib/bps.js';

// - - - - - - - - - - - - - - - - - - - - - - - - - - - -

export default async function verifyPatchFile (args, terminal)
{
	const {
		values,
		positionals
	} = parseArgs({
		args,
		options : {
			help : {
				type : 'boolean',
				short : 'h',
			}
		},
		strict : true,
		allowPositionals : true
	});

	if (values.help)
	{
		terminal.out(manual);

		return 0;
	}

	const [patch] = positionals;

	const {
		checksum
	} = parse(
		await readBinaryFile(patch)
	);

	terminal.log(`Patch has checksum ${checksum} and is valid.`);
}
