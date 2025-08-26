const math = require('../math');
test('soma 2 + 3 igual a 5', () => { 
expect(math.add(2, 3)).toBe(5); 
}); 

test('soma 0 + 0 igual a 0', () => {
  expect(math.add(0, 0)).toBe(0); 
});

test('soma -1 + 1 igual a 0', () => {
  expect(math.add(-1, 1)).toBe(0); 
});

test('soma 10 + 15 igual a 25', () => {
  expect(math.add(10, 15)).toBe(25); 
});

test('soma 4 + 4 igual a 10', () => {
  expect(math.add(4, 4)).toBe(10);npx
});