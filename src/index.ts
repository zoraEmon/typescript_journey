import {greeting} from './practice/week-1/typesAndInterfaces.js';
import { dogGreeting } from './practice/week-1/typesAndInterfaces.js';

function helloWorld(str: string) {
    return(
        `Hello, World! I am ${str}!`
    );
}

console.log(helloWorld("Zoraemon"));
greeting();
dogGreeting();