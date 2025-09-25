// Concrete Factory

import { UIFactory } from "./UIFactory";
import { Button } from "./Button";
import { Checkbox } from "./Checkbox";
import { MacButton } from "./MacButton";
import { MacCheckbox } from "./MacCheckbox";

export class MacFactory implements UIFactory {
    createButton(): Button {
        return new MacButton();
    }

    createCheckbox(): Checkbox {
        return new MacCheckbox();
    }
}