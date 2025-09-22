import { ConsoleLogger } from "./ConsoleLogger";
import { FileLogger } from "./FileLogger";

const consoleLogger = new ConsoleLogger().createLogger();
const fileLogger = new FileLogger().createLogger();

consoleLogger.log("Merhaba, konsol logu!");
fileLogger.log("Merhaba, dosya logu!");