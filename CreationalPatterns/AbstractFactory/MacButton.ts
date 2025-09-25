// Concrete Products
import { Button } from "./Button";

export class MacButton implements Button {
    paint(): void {
        console.log("Mac tarzı buton render edildi.");
    }
}