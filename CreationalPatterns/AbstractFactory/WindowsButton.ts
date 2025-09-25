// Concrete Products
import { Button } from "./Button";

export class WindowsButton implements Button {
    paint(): void {
        console.log("Painting a button in Windows style.");
    }
}