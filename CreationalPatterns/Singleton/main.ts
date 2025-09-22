
import { DatabaseConnection } from "./DatabaseConnection";

const db = DatabaseConnection.getInstance().getConnection();

db.run(
    "CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT)",
    (err) => {
        if (err) console.error(err.message);
    }
);

db.run("INSERT INTO users(name) VALUES(?)", ["Ali"]);
db.run("INSERT INTO users(name) VALUES(?)", ["Ayşe"]);

db.all("SELECT * FROM users", [], (err, rows) => {
    if (err) {
        console.error(err.message);
        return;
    }
    console.log("Users tablosu verileri:");
    (rows as { id: number; name: string }[]).forEach(row => {
        console.log(`${row.id} - ${row.name}`);
    });
});
