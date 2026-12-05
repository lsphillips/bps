import {
	parseArgs
} from 'node:util';
import manual from './manuals/create.txt' with { type : 'text' };
import {
	readBinaryFile,
	writeBinaryFile
} from '../file.js';
import {
	build,
	serialize
} from '../../lib/bps.js';

// - - - - - - - - - - - - - - - - - - - - - - - - - - - -

export default async function createPatchFile (args, terminal)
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

	const [source, target, output] = positionals;

	const patch = serialize(
		build(
			await readBinaryFile(source),
			await readBinaryFile(target)
		)
	);

	await writeBinaryFile(output, patch.buffer);

	terminal.log(`Patch was generated successfully with checksum ${patch.checksum}.`);
}
