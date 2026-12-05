import {
	parseArgs
} from 'node:util';
import manual from './manuals/apply.txt' with { type : 'text' };
import {
	readBinaryFile,
	writeBinaryFile
} from '../file.js';
import {
	parse,
	apply
} from '../../lib/bps.js';

// - - - - - - - - - - - - - - - - - - - - - - - - - - - -

export default async function applyPatchFile (args, terminal)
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

	const [patch, source, output] = positionals;

	const {
		instructions
	} = parse(
		await readBinaryFile(patch)
	);

	const result = apply(
		instructions, await readBinaryFile(source)
	);

	await writeBinaryFile(output, result);

	terminal.log('Patch was applied successfully.');

	return 0;
}
