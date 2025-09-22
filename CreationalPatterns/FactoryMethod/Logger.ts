export abstract class Logger{
    abstract log(message:string):void;

    abstract createLogger():Logger;
}