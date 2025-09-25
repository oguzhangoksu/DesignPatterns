import { UIFactory } from "./UIFactory";
import { MacFactory } from "./MacFactory";
import { WindowsFactory } from "./WindowsFactory";

function app(factory: UIFactory){
    const button = factory.createButton();
    const checkbox = factory.createCheckbox();

    button.paint();
    checkbox.paint();
}

const currentOS = "windows"; 

let factory: UIFactory;

if (currentOS === "windows") {
    factory = new WindowsFactory();
} else {
    factory = new MacFactory();
}

app(factory);
