import { sum } from "./sum.js";


test('sum test', () => { 
    const result = sum(10,30)
    expect(result).toBe(40)
})
