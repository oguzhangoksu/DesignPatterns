// Concrete Factory

import { UIFactory } from "./UIFactory";
import { Button } from "./Button";
import { Checkbox } from "./Checkbox";
import { WindowsButton } from "./WindowsButton";
import { WindowsCheckbox } from "./WindowsCheckbox";

export class WindowsFactory implements UIFactory {
    createButton(): Button {
        return new WindowsButton();
    } 
    createCheckbox(): Checkbox {
        return new WindowsCheckbox();
    }
}