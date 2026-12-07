
import { test, expect } from "@playwright/test";

test('Login', async ({ page }) => {

    // Exercise 1: Display your name
    console.log("My name is Vasanth");
    await page.pause();

    // Exercise 2: Create variables
    let name: string = "Vasanth";
    let age: number = 33;
    let role: string = "Software Tester";
    await page.pause();

    console.log("Name:", name);
    console.log("Age:", age);
    console.log("Role:", role);
    await page.pause();

    // Exercise 3: Calculate
    let num1: number = 10;
    let num2: number = 20;

    await page.pause();

    console.log("Addition:", num1 + num2);
    console.log("Subtraction:", num1 - num2);
    console.log("Multiplication:", num1 * num2);
    console.log("Division:", num1 / num2);
    await page.pause();
 


    // Exercise 4: Condition
    let marks: number = 85;

    if (marks >= 50) {
        console.log("Result: Pass");
    } else {
        console.log("Result: Fail");
    }

    // Exercise 5: Loop
    for (let i: number = 1; i <= 5; i++) {
        console.log("Number:", i);
    }

    // Exercise 6: Function
    function greet(name: string): string {
        return "Hello, " + name + "! Welcome to Playwright.";
    }

    console.log(greet("Vasanth"));

});
