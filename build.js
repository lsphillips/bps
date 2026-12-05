import {
	build
} from 'esbuild';

// - - - - - - - - - - - - - - - - - - - - - - - - - - - -

function bundle (entry, outfile, format)
{
	return build({
		entryPoints : [
			entry
		],
		outfile,
		format,
		bundle : true,
		minify : true,
		platform : 'node',
		target : 'node26',
		packages : 'external',
		loader : {
			'.txt' : 'text'
		}
	});
}

// - - - - - - - - - - - - - - - - - - - - - - - - - - - -

await Promise.all([

	// Library.
	bundle('lib/bps.js', 'bps.js', 'esm'),
	bundle('lib/bps.js', 'bps.cjs', 'cjs'),

	// CLI.
	bundle('bin/bps.js', 'bps.cli.js', 'esm'),
]);
