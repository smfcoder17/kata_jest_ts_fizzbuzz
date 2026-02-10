import { SystemUnderTest } from "../src/systemUnderTest"

test("étant donné getMessage, quand 'Jérôme' est passé, alors 'Hello Jérôme' est retourné", () => {
    const sut = new SystemUnderTest()

    const actual = sut.getMessage("Jérôme")

    expect(actual).toEqual("Hello Jérôme")
})

describe("Exigences FizzBuzz", () => {
    test.each([
        [1, "1"],
        [2, "2"],
        [3, "Fizz"],
        [6, "Fizz"],
        [5, "Buzz"],
        [10, "Buzz"],
        [15, "FizzBuzz"],
        [30, "FizzBuzz"],
    ])("étant donné %s, alors %s est retourné", (input, expected) => {
        const sut = new SystemUnderTest()

        const actual = sut.fizzBuzz(input)

        expect(actual).toEqual(expected)
    })

    test.each([
        [13, "Fizz"],
        [59, "Buzz"],
        [53, "FizzBuzz"],
        [35, "FizzBuzz"],
    ])("étant donné %s contient un chiffre, alors %s est retourné", (input, expected) => {
        const sut = new SystemUnderTest()

        const actual = sut.fizzBuzz(input)

        expect(actual).toEqual(expected)
    })
})