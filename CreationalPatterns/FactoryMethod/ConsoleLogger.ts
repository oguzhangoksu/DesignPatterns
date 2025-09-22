import { Logger } from "./Logger";

export class ConsoleLogger extends Logger {

    log(message: string):void{
        console.log("ConsoleLogger: " + message);
    }
    
    createLogger(): Logger{
        return new ConsoleLogger();
    }

}