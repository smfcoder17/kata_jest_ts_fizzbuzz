export class SystemUnderTest {
    constructor() {
    }
    getMessage = (name: string) => {
        return `Hello ${name}`
    }

    fizzBuzz = (value: number) => {
        const asText = String(value)
        const fizz = value % 3 === 0 || asText.includes("3")
        const buzz = value % 5 === 0 || asText.includes("5")

        if (fizz && buzz) {
            return "FizzBuzz"
        }
        if (fizz) {
            return "Fizz"
        }
        if (buzz) {
            return "Buzz"
        }
        return asText
    }
}
