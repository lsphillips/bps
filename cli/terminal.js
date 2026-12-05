export default class Terminal
{
	constructor (stdout, stderr)
	{
		this.stdout = stdout;
		this.stderr = stderr;
	}

	out (message)
	{
		this.stdout.write(message + '\n');
	}

	err (error)
	{
		this.stderr.write(`Error: ${error instanceof Error ? error.message : error}\n`);
	}

	log (message)
	{
		this.stderr.write(message + '\n');
	}
}
