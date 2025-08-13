class Logger {
  error(message: string, error: any) {
    console.error(`${new Date().toISOString()} ${message} ${error.toString()}`);
  }

  info(message: string) {
    console.info(`\n${new Date().toISOString()} ${message}`);
  }

  log(message: string) {
    console.log(`\n${new Date().toISOString()} ${message}`);
  }
}

export default new Logger();
