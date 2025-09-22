import { Logger } from "./Logger";
import * as fs from "fs";


export class FileLogger extends Logger{
    private file = "log.txt";

    log(message:string):void{
        fs.appendFileSync(this.file, "FileLogger: " + message + "\n");
    }
    
    createLogger(): Logger {
        return new FileLogger();
    }

}