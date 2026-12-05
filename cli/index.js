import {
	parseArgs
} from 'node:util';
import Terminal from './terminal.js';
import help from './commands/help.js';
import verify from './commands/verify.js';
import apply from './commands/apply.js';
import create from './commands/create.js';

// - - - - - - - - - - - - - - - - - - - - - - - - - - - -

export async function run (args, stdout, stderr, {
	name,
	version
})
{
	const terminal = new Terminal(stdout, stderr);

	const {
		values,
		positionals
	} = parseArgs({
		args,
		options : {
			help : {
				type : 'boolean',
				short : 'h',
				default : true
			},
			version : {
				type : 'boolean',
				short : 'v',
			}
		},
		strict : false
	});

	const [command] = positionals, [, ...argv] = args;

	if (command)
	{
		try
		{
			if (command === 'verify')
			{
				return await verify(argv, terminal);
			}

			if (command === 'apply')
			{
				return await apply(argv, terminal);
			}

			if (command === 'create')
			{
				return await create(argv, terminal);
			}
		}
		catch (error)
		{
			terminal.err(error);

			return 1;
		}

		terminal.err(`Unknown command: ${command}`);

		return 2;
	}

	if (values.version)
	{
		terminal.out(version);

		return 0;
	}

	if (values.help)
	{
		return await help(terminal);
	}
}
