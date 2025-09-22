import sqlite3 from "sqlite3";

export class DatabaseConnection {
    private static instance: DatabaseConnection;
    private connection: sqlite3.Database;

    private constructor(){
        this.connection = new sqlite3.Database("testdb.db",(err)=>{
            if (err) {
                console.error("Database connection error:", err.message);
            } else {
                console.log("SQLite Database connected!");
            }
        });
    }

    public static getInstance(): DatabaseConnection{
        if(!DatabaseConnection.instance){
            DatabaseConnection.instance = new DatabaseConnection();
        }
        return DatabaseConnection.instance;
    }

    public getConnection(): sqlite3.Database {
        return this.connection;
    }

}