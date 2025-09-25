// Concrete Products

import { Checkbox } from "./Checkbox";

export class MacCheckbox implements Checkbox {
    paint(): void {
        console.log("Mac tarzı checkbox render edildi.");
    }
}